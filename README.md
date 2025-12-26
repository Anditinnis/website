# website

python manage.py createsuperuser

# Введите данные:
Username: admin
Email address: admin@example.com
Password: admin123  (или любой другой, минимум 8 символов)
Password (again): admin123

# Откройте первый терминал/командную строку
cd ..\my-website\backend

# Активируйте виртуальное окружение (если не активировано)
venv\Scripts\activate

# Запустите Django сервер
python manage.py runserver


# Откройте второй терминал/командную строку
cd ..\Desktop\my-website

# Запустите React сервер
npm start