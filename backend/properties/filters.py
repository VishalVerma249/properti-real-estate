import django_filters
from .models import Property

class PropertyFilter(django_filters.FilterSet):
    min_budget = django_filters.NumberFilter(field_name="budget", lookup_expr='gte')
    max_budget = django_filters.NumberFilter(field_name="budget", lookup_expr='lte')

    class Meta:
        model = Property
        fields = ['city', 'type', 'min_budget', 'max_budget']
