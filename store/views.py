from django.shortcuts import render


def index_view(request):
    return render(request, 'index.html')


def about_view(request):
    return render(request, 'about.html')


def collection_view(request):
    return render(request, 'collection.html')


def contact_view(request):
    return render(request, 'contact.html')


def location_view(request):
    return render(request, 'location.html')


def product_view(request):
    return render(request, 'product.html')
