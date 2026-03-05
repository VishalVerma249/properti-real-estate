from django.db import models

class Property(models.Model):
    TYPE_CHOICES = [
        ('Rent', 'Rent'),
        ('Buy', 'Buy'),
    ]
    CITY_CHOICES = [
        ('Lucknow', 'Lucknow'),
        ('Mathura', 'Mathura'),
        ('Delhi', 'Delhi'),
    ]

    title = models.CharField(max_length=255)
    description = models.TextField()
    type = models.CharField(max_length=4, choices=TYPE_CHOICES, db_index=True)
    city = models.CharField(max_length=50, choices=CITY_CHOICES, db_index=True)
    budget = models.DecimalField(max_digits=15, decimal_places=2, db_index=True)
    image_url = models.URLField(max_length=500, blank=True)
    bedrooms = models.IntegerField(default=1)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} - {self.city} ({self.type})"

class Review(models.Model):
    property = models.ForeignKey(Property, related_name='reviews', on_delete=models.CASCADE)
    user_name = models.CharField(max_length=100)
    rating = models.IntegerField(choices=[(i, i) for i in range(1, 6)])
    comment = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.rating} star by {self.user_name} for {self.property.title}"
