from django.urls import path

from .views import PizzaListApi, PizzaDetailApi

urlpatterns = [
    path("pizzas/", PizzaListApi.as_view()),
    path("pizzas/<int:pk>/", PizzaDetailApi.as_view()),
]