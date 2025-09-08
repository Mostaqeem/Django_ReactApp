from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Note

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User #built-in User model
        fields = ["id", "username", "password"]
        extra_kwargs = {
            "password": {"write_only": True}  # Password should not be able to be read
        }
        
    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data["username"],
            password=validated_data["password"]
        )
        return user
    
    
class NoteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Note
        fields = ["id", "title", "content", "created_at", "author"]
        read_only_fields = ["created_at", "author"]
        extra_kwargs = {
            "author": {"read_only": True}
        }