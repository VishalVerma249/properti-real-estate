from django.core.management.base import BaseCommand
from properties.models import Property, Review
import random

class Command(BaseCommand):
    help = 'Seeds the database with 30 mock properties'

    def handle(self, *args, **kwargs):
        Review.objects.all().delete()
        Property.objects.all().delete()
        
        cities = ['Lucknow', 'Mathura', 'Delhi']
        types = ['Rent', 'Buy']
        
        mock_images = [
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80',
            'https://images.unsplash.com/photo-1580587771525-78b9dba3b468?auto=format&fit=crop&w=400&q=80',
            'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=400&q=80',
            'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=400&q=80',
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80'
        ]

        # Luckow Adjectives for properties
        adjectives = ['Spacious', 'Modern', 'Cozy', 'Luxurious', 'Affordable', 'Beautiful', 'Elegant']
        types_buildings = ['Apartment', 'Villa', 'Penthouse', 'Studio', 'House']

        for city in cities:
            for i in range(10):
                prop_type = random.choice(types)
                budget = random.randint(5000, 50000) if prop_type == 'Rent' else random.randint(2000000, 20000000)
                bedrooms = random.randint(1, 5)
                
                title = f"{random.choice(adjectives)} {bedrooms}BHK {random.choice(types_buildings)} in {city}"
                
                long_desc = f"Discover your dream {random.choice(types_buildings).lower()} in the heart of {city}. This exceptional {bedrooms}-bedroom property features a breathtaking architectural design adorned with high-end finishes, extensive natural light through floor-to-ceiling windows, and panoramic views of the city. Enjoy access to premium amenities including state-of-the-art fitness centers, lush landscaped gardens, and 24/7 concierge services. Whether you are looking for a serene retreat or an entertainer's paradise, this property delivers unparalleled luxury and comfort, promising an unmatched lifestyle for you and your family."
                
                prop = Property.objects.create(
                    title=title,
                    description=long_desc,
                    type=prop_type,
                    city=city,
                    budget=budget,
                    image_url=random.choice(mock_images),
                    bedrooms=bedrooms
                )
                
                review_names = ["Arjun Singh", "Priya Sharma", "Rahul Gupta", "Neha Verma", "Vikram Malhotra", "Meera Reddy", "Anjali Desai", "Rohan Mehta"]
                review_comments = [
                    "Absolutely stunning property. The views are unmatched!",
                    "Loved the modern architecture and the spacious living areas.",
                    "The amenities are top-notch and the location is perfect.",
                    "A truly premium living experience, highly recommended.",
                    "Great value for the price and the neighborhood is very peaceful.",
                    "The interiors are luxuriously finished and the natural light is beautiful."
                ]
                
                for _ in range(random.randint(3, 4)):
                    Review.objects.create(
                        property=prop,
                        user_name=random.choice(review_names),
                        rating=random.randint(4, 5),
                        comment=random.choice(review_comments)
                    )
                
        self.stdout.write(self.style.SUCCESS('Successfully seeded database with 30 properties (10 per city)'))
