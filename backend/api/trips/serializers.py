from rest_framework import serializers

from api.trips.locations.images.models import Image
from api.trips.locations.images.serializers import ImageSerializer
from api.trips.models import Trip

class TripSerializer(serializers.ModelSerializer):
    preview_images = serializers.SerializerMethodField()

    class Meta:
        model = Trip
        fields = ['id', 'name', 'start_date', 'end_date', 'preview_images']

    def get_preview_images(self, trip):
        images = Image.objects.filter(
            location__trip_id=trip.id
        ).order_by('id')[:5]

        return ImageSerializer(
            images,
            many=True,
            context=self.context
        ).data