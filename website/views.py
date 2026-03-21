from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login
from django.contrib.auth.forms import AuthenticationForm
from django.contrib.auth.decorators import login_required

# --- PROTECTED PAGES ---
@login_required 
def squirrels(request):
    return render(request, 'website/squirrels.html')

# --- PUBLIC PAGES ---
def home(request):
    return render(request, 'website/index.html')

def about(request):
    return render(request, 'website/about.html')

def portfolio(request):
    return render(request, 'website/portfolio.html')

def reviews(request):
    return render(request, 'website/reviews.html')

def services(request):
    return render(request, 'website/services.html')

def start(request):
    return render(request, 'website/start.html')

# --- FORM LOGIC ---
def login_view(request):
    if request.method == 'POST':
        form = AuthenticationForm(request, data=request.POST)
        if form.is_valid():
            user = form.get_user()
            login(request, user)
            return redirect('squirrels')
    else:
        form = AuthenticationForm()
    return render(request, 'website/login-view.html', {'form': form})

def request_page(request): 
    return render(request, 'website/request-page.html')

def submit(request):
    return render(request, 'website/submit.html')

def status(request):
    return render(request, 'website/status.html')

def wcag_compliance(request):
    return render(request, 'website/wcag-compliance.html')