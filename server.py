import json
import mimetypes
import re
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Lock
from urllib.parse import parse_qs, urlsplit

folder = Path(__file__).resolve().parent
orders_file = folder / 'orders.json'
lock = Lock()
moscow = timezone(timedelta(hours=3))
key = re.search(r"['\"]([a-f0-9-]+)['\"]", (folder / 'config.js').read_text('utf-8-sig'))[1]
files = {'index.html', 'checkout.html', 'style.css', 'favicon.ico', 'config.js',
         'order.js', 'validation.js', 'display.js', 'dishes.js'}
categories = {'soup_id': 'soup', 'main_course_id': 'main', 'salad_id': 'starter',
              'drink_id': 'drink', 'dessert_id': 'dessert'}
fields = ['full_name', 'email', 'phone', 'delivery_address', 'delivery_type',
          'delivery_time', 'comment', 'subscribe', *categories]


def check_order(order, menu):
    for field in ['full_name', 'email', 'phone', 'delivery_address']:
        if not isinstance(order.get(field), str) or not order[field].strip():
            raise ValueError('Заполните контактные данные.')
    if not re.fullmatch(r'\S+@\S+\.\S+', order['email']):
        raise ValueError('Проверьте email.')
    if order.get('subscribe', 0) not in (0, 1):
        raise ValueError('Проверьте подписку.')
    if order.get('delivery_type') not in ('by_time', 'now'):
        raise ValueError('Выберите способ доставки.')
    if order['delivery_type'] == 'by_time':
        time = str(order.get('delivery_time', ''))
        now = datetime.now(moscow).strftime('%H:%M')
        if not re.fullmatch(r'\d\d:[0-5][05]', time) or not '07:00' <= time <= '23:00' or time < now:
            raise ValueError('Выберите время с 07:00 до 23:00 с шагом 5 минут, не раньше текущего.')
    for field, category in categories.items():
        number = order.get(field)
        if number is None:
            continue
        if type(number) is not int or number not in menu or menu[number]['category'] != category:
            raise ValueError('Проверьте выбранные блюда.')
    if not order.get('drink_id') or not (order.get('main_course_id') or
                                         order.get('soup_id') and order.get('salad_id')):
        raise ValueError('Выберите доступное комбо.')


class Handler(BaseHTTPRequestHandler):
    def log_request(self, code, size=None):
        path = urlsplit(self.path).path
        if path.startswith(('/labs/api/', '/api/')):
            print(self.command, path, code, flush=True)

    def send_data(self, status, data, content_type='application/json; charset=utf-8'):
        if not isinstance(data, bytes):
            data = json.dumps(data, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header('Content-Type', content_type)
        self.send_header('Content-Length', str(len(data)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(data)

    def read_data(self):
        size = int(self.headers.get('Content-Length', 0))
        if not 0 < size <= 32768 or self.headers.get_content_type() != 'application/json':
            raise ValueError('Ожидается JSON размером до 32 КБ.')
        data = json.loads(self.rfile.read(size))
        if not isinstance(data, dict):
            raise ValueError('Ожидается объект JSON.')
        return data

    def process(self):
        url = urlsplit(self.path)
        name = url.path[1:] or 'index.html'
        if name in files or re.fullmatch(r'images/[\w-]+\.jpe?g', name):
            if self.command != 'GET':
                return self.send_data(405, {'error': 'Метод недоступен'})
            file = folder / name
            if file.is_file():
                return self.send_data(200, file.read_bytes(), mimetypes.guess_type(name)[0] or 'application/octet-stream')
        dishes = json.loads((folder / 'dishes.json').read_text('utf-8-sig'))
        menu = {dish['id']: dish for dish in dishes}
        if self.command == 'GET' and url.path in ('/labs/api/dishes', '/api/dishes'):
            self.send_data(200, dishes)
            return
        match = re.fullmatch(r'/labs/api/dishes/(\d+)', url.path)
        if match and self.command == 'GET' and int(match[1]) in menu:
            return self.send_data(200, menu[int(match[1])])
        if url.path == '/labs/api/cart' and self.command == 'POST':
            ids = self.read_data().get('ids')
            if not isinstance(ids, list) or len(ids) > 5 or any(type(i) is not int or i not in menu for i in ids):
                raise ValueError('Проверьте состав заказа.')
            return self.send_data(200, {'ok': True})
        match = re.fullmatch(r'/labs/api/orders(?:/(\d+))?', url.path)
        if match:
            if parse_qs(url.query).get('api_key') != [key]:
                return self.send_data(403, {'error': 'Неверный ключ'})
            data = self.read_data() if self.command in ('POST', 'PUT') else {}
            with lock:
                return self.orders(int(match[1]) if match[1] else None, data, menu)
        self.send_data(404, {'error': 'Не найдено'})

    def orders(self, number, data, menu):
        orders = json.loads(orders_file.read_text('utf-8-sig')) if orders_file.exists() else []
        order = next((item for item in orders if item['id'] == number), None)
        if number is not None and order is None:
            return self.send_data(404, {'error': 'Заказ не найден'})
        if self.command == 'GET':
            return self.send_data(200, orders if number is None else order)
        now = datetime.now(moscow)
        if self.command == 'DELETE' and order:
            orders.remove(order)
        else:
            if self.command == 'POST' and number is None:
                if len(orders) >= 10:
                    return self.send_data(409, {'error': 'Достигнут лимит в 10 заказов.'})
                number = max([item['id'] for item in orders] + [0]) + 1
                order = {'id': number, 'student_id': 1, 'created_at': now.isoformat()}
                orders.append(order)
            elif self.command != 'PUT' or not order:
                return self.send_data(405, {'error': 'Метод недоступен'})
            order.update({field: data[field] for field in fields if field in data})
            check_order(order, menu)
            order['updated_at'] = now.isoformat()
        temp = orders_file.with_suffix('.tmp')
        temp.write_text(json.dumps(orders, ensure_ascii=False, indent=4), encoding='utf-8')
        temp.replace(orders_file)
        self.send_data(201 if self.command == 'POST' else 200, order)

    def do_GET(self):
        try:
            self.process()
        except (json.JSONDecodeError, UnicodeError):
            self.send_data(400, {'error': 'Ошибка чтения JSON.'})
        except ValueError as error:
            self.send_data(422, {'error': str(error)})
        except OSError:
            self.send_data(500, {'error': 'Ошибка доступа к файлам сервера.'})

    do_POST = do_PUT = do_DELETE = do_GET


if __name__ == '__main__':
    try:
        with ThreadingHTTPServer(('127.0.0.1', 8008), Handler) as server:
            print('Лабораторная 8 | http://127.0.0.1:8008 | Для остановки нажмите Ctrl+C')
            server.serve_forever()
    except KeyboardInterrupt:
        print('Сервер остановлен.')
    except OSError as error:
        print('Порт 8008 уже занят.' if error.winerror == 10048 else str(error))
