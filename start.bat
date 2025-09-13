@echo off
call env\Scripts\activate
start cmd /k "python manage.py runserver"
cd frontend
start cmd /k "npm start"