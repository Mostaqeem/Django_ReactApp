from django.shortcuts import render
from django.contrib.auth.models import User
from rest_framework import generics
from .serializers import UserSerializer, NoteSerializer
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import Note
# Create your views here.


class CreateUserView(generics.CreateAPIView):
     queryset = User.objects.all()
     serializer_class = UserSerializer
     permission_classes = [AllowAny]  # Allow any user to create an account
     
     
class NoteListCreate(generics.ListCreateAPIView): # View to list and create notes
     serializer_class = NoteSerializer
     permission_classes = [IsAuthenticated]  # Only authenticated users can access this view
     
     def get_queryset(self):
          user = self.request.user # Get the currently authenticated user. Here, request is the HTTP request object

          return Note.objects.filter(author=user)  # Notes that only belong to the authenticated user
     
     def perform_create(self, serializer): # overriding and customizing the perform_create method of the ListCreateAPIView
          if serializer.is_valid():
               serializer.save(author = self.request.user)  # Automatically set the author to the currently authenticated user
          else:
               print(serializer.errors)  # Print errors to the console for debugging
               
               
class NoteDelete(generics.DestroyAPIView): # View to delete a note
     # queryset = Note.objects.all() # redundant, because we will filter by user in get_queryset
     serializer_class = NoteSerializer
     permission_classes = [IsAuthenticated]  # Only authenticated users can delete notes
     
     def get_queryset(self):
          user = self.request.user
          return Note.objects.filter(author=user)  # Only allow deletion of notes that belong to the authenticated user

