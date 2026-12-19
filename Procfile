web: sh -c 'if [ -d backend ]; then cd backend; fi; exec gunicorn config.wsgi:application --bind 0.0.0.0:$PORT --workers 2 --threads 4 --timeout 120'
