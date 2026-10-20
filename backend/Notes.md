// Rebuild and Restart All Services
docker compose up -d --build

//only BE
docker compose up -d --build backend

//only Restart
docker compose restart

// live logs
docker compose logs -f --tail=30 backend
