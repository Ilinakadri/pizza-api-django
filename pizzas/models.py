from django.db import models


class Pizza(models.Model):
    name = models.CharField(max_length=100)
    ingredients = models.JSONField(default=list)
    image_url = models.URLField(blank=True)

    def __str__(self):
        return self.name