#!/bin/bash

http POST http://localhost:8080/tasks title="Первая задача" completed:=false
http POST http://localhost:8080/tasks title="Вторая задача" completed:=false
http POST http://localhost:8080/tasks title="Третья задача" completed:=false
http POST http://localhost:8080/tasks title="Четвертая задача" completed:=false

http PUT http://localhost:8080/tasks id:=1 title="Измененная первая задача" completed:=false
http PUT http://localhost:8080/tasks id:=2 title="222 Измененная вторая задача" completed:=true

http http://localhost:8080/tasks