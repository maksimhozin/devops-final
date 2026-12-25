# devops-final

## 1. Локальный запуск
Замените `your-username` в docker-compose.yml, затем:

    docker compose up -d --build
    curl localhost:3000/
    curl localhost:3000/health
    curl localhost:3000/metrics

Prometheus: http://localhost:9090/targets (app должен быть UP).
Grafana: http://localhost:3001 (admin / admin).

## 2. GitHub и CI/CD
Создайте пустой репозиторий devops-final, затем:

    git init -b main
    git add README.md .gitignore
    git commit -m "Initial commit"
    git remote add origin https://github.com/maksimhozin/devops-final.git
    git push -u origin main
    git checkout -b develop
    git add .
    git commit -m "Add app, Docker, CI/CD, Ansible"
    git push -u origin develop

Откройте PR develop -> main и дождитесь lint и test.
В Settings -> Branches добавьте правило для main: Require a pull request before
merging и Require status checks to pass (lint, test).
Смержите PR. build-and-push запустится уже после мержа (на PR он пропускается).

## 3. Ansible (Ubuntu/Debian или WSL2 с systemd)

    sudo apt install ansible
    ansible-playbook ansible/deploy.yml --ask-become-pass

Запустите повторно: в итоге должно быть changed=0.

Если локального образа нет, он скачивается из ghcr.io: сделайте пакет публичным
или выполните `sudo docker login ghcr.io`.
Порты те же, что при локальном запуске, поэтому сначала выполните `docker compose down`.

CI/CD check
