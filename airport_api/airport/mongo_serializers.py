from rest_framework import serializers

class AirlineSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=120)
    code = serializers.CharField(required=False, allow_blank=True)
    country = serializers.CharField(required=False, allow_blank=True)
    is_active = serializers.BooleanField(default=True)
    created_at = serializers.DateTimeField(required=False)


class FlightEventSerializer(serializers.Serializer):
    flight_id = serializers.IntegerField()        # ID de Vehiculo (Postgres)
    airline_id = serializers.CharField()
    class Event:
        CREATED = "created"
        BOARDING_STARTED = "boarding stated"
        DEPARTED = "departed"
        DELAYED = "delayed"
        CANCELLED = "cancelled"
        

        CHOICES = [
            (CREATED, "Created"),
            (BOARDING_STARTED, "Boarding started"),
            (DEPARTED, "Departed"),
            (DELAYED, "Delayed"),
            (CANCELLED, "Cancelled"),
        ]

    event_type = serializers.ChoiceField(
        choices=Event.CHOICES,
        default=Event.CREATED
    )

    class Source:
        WEB = "web"
        MOBILE = "mobile"
        SYSTEM = "system"

        CHOICES = [
            (WEB, "Web"),
            (MOBILE, "MObile"),
            (SYSTEM, "System"),
        ]

    source = serializers.ChoiceField(
        choices=Source.CHOICES,
        default=Source.WEB
    )
    note = serializers.CharField(required=False, allow_blank=True)
    created_at = serializers.DateTimeField(required=False)


