/**
 * The Django Lab chapters.
 *
 * The Django path in twelve chapters: the project, the apps, the models,
 * the ORM, the admin, the forms, the views, the templates, the URLs, the
 * middleware, the testing and the REST framework.
 *
 * Every chapter carries a goal, the study material with worked
 * examples, the exam instructions and the outcome, so the panel
 * above the rail teaches before the task is attempted.
 */

/** The course card the catalog shows for this track. */
export const DJANGO_COURSE = {
  name: 'The Django Bench: Web Applications',
  level: 'Intermediate',
  hours: 'About 50 hours',
  free: true,
  topics: [
    'Setting up a project and its settings',
    'Apps and how they are registered',
    'Models, fields, keys and migrations',
    'The ORM: queries, filters and aggregates',
    'The admin site',
    'Forms and model forms',
    'Function views and class based views',
    'Templates, inheritance and the template tags',
    'URL routing and reverse',
    'Middleware and static files',
    'Testing with the test client',
    'The REST framework'
  ],
  outcome: 'Build a complete web application on Django: a schema, an ORM layer, a user interface, an admin and an API.',
  needs: 'You need Python. Django is free, runs on any machine with Python, and the whole course runs from one command.',
  tools: [
    {
      name: 'Django',
      purpose: 'The framework itself. It gives you the ORM, the admin site, the template engine, the URL router and the security, so a lot of the work is already done.',
      download: 'https://www.djangoproject.com/download/',
      linkText: 'Free from djangoproject.com',
      tutorial: [
        'Create a virtual environment with "python -m venv .venv" and activate it.',
        'Install the framework with "pip install django".',
        'Create a project with "django-admin startproject mysite" and enter the folder.',
        'Run "python manage.py migrate" to set up the database, then "python manage.py runserver".',
        'Open http://127.0.0.1:8000/admin and create a superuser with "python manage.py createsuperuser".'
      ],
      code: 'python -m venv .venv && source .venv/bin/activate\npip install django\ndjango-admin startproject mysite\ncd mysite && python manage.py migrate\npython manage.py runserver'
    },
    {
      name: 'VS Code',
      purpose: 'The editor that gives you the Django extension, so that `settings.py`, the models and the templates are highlighted and the imports are resolved.',
      download: 'https://code.visualstudio.com/download',
      linkText: 'Free from code.visualstudio.com',
      tutorial: [
        'Install it and open the folder that holds manage.py.',
        'Add the "Django" extension by Microsoft for the syntax and the snippets.',
        'Add the "Python" extension and choose the interpreter inside the virtual environment.',
        'Open settings.py and press Ctrl+Space to see the settings Django understands.',
        'Use the terminal inside the editor to run "python manage.py runserver" beside the code.'
      ],
      code: 'Select the interpreter: .venv/bin/python\nCtrl+Shift+P  ->  Python: Select Interpreter\n\nDjango extension: templates, settings and models all resolve.'
    },
    {
      name: 'Django shell',
      purpose: 'The command line where you talk to the ORM directly. It is the fastest way to check what is actually in the database, and it needs no server running.',
      download: 'https://docs.djangoproject.com/en/5.2/django-shell/',
      linkText: 'Guide at docs.djangoproject.com',
      tutorial: [
        'Run "python manage.py shell" from the project folder.',
        'Type "Post.objects.all()" to see every row.',
        'Type "Post.objects.create(title=\'Hello\')" to add one.',
        'Type "Post.objects.filter(is_published=True)" to narrow it down.',
        'Exit with "exit()" or Ctrl+D.'
      ],
      code: '>>> Post.objects.all()\n<QuerySet [<Post: Hello Django>]>\n>>> Post.objects.filter(is_published=True).count()\n3\n>>> exit()'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const DJANGO_CHAPTERS = {
  'Django · Setup': {
    goal: 'Create a project, point it at a database and run it.',
    material: [
      {
        title: 'A project and an app',
        body: 'A project is the whole site: the settings, the URL list and the management commands. An app is a piece of the site with its own models, views and templates. One project holds many apps, and an app is what you add to it as the site grows.',
        code: 'django-admin startproject mysite\ncd mysite\npython manage.py startapp blog\n\n# mysite/settings.py\nINSTALLED_APPS = [\n    "django.contrib.admin",\n    "django.contrib.auth",\n    "django.contrib.contenttypes",\n    "django.contrib.sessions",\n    "django.contrib.messages",\n    "django.contrib.staticfiles",\n    "blog",              # your own app\n]'
      },
      {
        title: 'The settings you will change first',
        body: 'Most projects start with SQLite, which is a file and needs nothing installed. `SECRET_KEY` signs things such as sessions and password reset tokens, and it must not be the example one in a real deployment. `DEBUG` is on while you are building and off everywhere else, because it shows the settings and the traceback to anyone who triggers an error.',
        code: '# settings.py\nSECRET_KEY = os.environ.get("DJANGO_SECRET_KEY", "dev-only-not-a-secret")\nDEBUG = os.environ.get("DJANGO_DEBUG", "1") == "1"\nALLOWED_HOSTS = ["127.0.0.1", "localhost"]\n\nDATABASES = {\n    "default": {\n        "ENGINE": "django.db.backends.sqlite3",\n        "NAME": BASE_DIR / "db.sqlite3",\n    }\n}'
      },
      {
        title: 'Migrations are the schema history',
        body: 'A migration is a file describing a change to the models: a table created, a column added, an index dropped. `makemigrations` reads the models and writes the file; `migrate` reads the file and applies it to the database. They are two steps on purpose, so the change can be reviewed before it runs.',
        code: 'python manage.py makemigrations blog\npython manage.py migrate\npython manage.py showmigrations\n\npython manage.py sqlmigrate blog 0001_initial   # the SQL it will run'
      },
      {
        title: 'The management commands',
        body: 'Django gives you commands for the whole life of the project: `runserver` to work in, `migrate` to set up the database, `createsuperuser` for the admin, `check` for problems and `shell` for the ORM. `check --deploy` runs the production checks, which is worth running before you deploy.',
        code: 'python manage.py runserver\npython manage.py check\npython manage.py check --deploy\npython manage.py createsuperuser\npython manage.py shell'
      },
      {
        title: 'The project layout',
        body: 'The layout Django creates is a convention and every Django project on earth has it. `settings.py` holds the configuration, `urls.py` the root URL list, `wsgi.py` the entry point for a server, and `manage.py` the script you run. Your own code lives in the apps, never in the project package.',
        code: 'mysite/\n  manage.py\n  mysite/\n    settings.py\n    urls.py\n    wsgi.py\n    asgi.py\n  blog/\n    models.py\n    views.py\n    urls.py\n    templates/\n    static/'
      },
      {
        title: 'Static files and where they go',
        body: 'A static file is a file served as it is: CSS, JavaScript, images. In development Django serves them for you. In production the web server does, and the `STATIC_ROOT` setting says where to collect them so a single command gathers everything in one place.',
        code: '# settings.py\nSTATIC_URL = "static/"\nSTATICFILES_DIRS = [BASE_DIR / "static"]\nSTATIC_ROOT = BASE_DIR / "staticfiles"\n\npython manage.py collectstatic'
      }
    ],
    exam: 'Create a project and an app, register the app in INSTALLED_APPS, run the migrations and start the development server.',
    outcome: 'You can start a Django project, add an app to it and run it on your own machine.'
  },
  'Django · Apps': {
    goal: 'Structure a project into apps and know how Django finds them.',
    material: [
      {
        title: 'What an app is for',
        body: 'An app is a Python package with a name, and Django uses that name to find the models, the templates and the static files inside it. Splitting by feature rather than by kind is the better habit: a `shop` app holding its models, views and templates together beats a `models` package holding everybody\'s models.',
        code: 'python manage.py startapp shop\n\nshop/\n  __init__.py\n  apps.py\n  models.py\n  views.py\n  urls.py\n  tests.py\n  admin.py'
      },
      {
        title: 'The app config',
        body: 'Every app has an `AppConfig` class, which is where the app\'s readable name and its default model live. Django finds it by default in `apps.py`, so in most projects you never have to touch it.',
        code: '# shop/apps.py\nfrom django.apps import AppConfig\n\nclass ShopConfig(AppConfig):\n    default_auto_field = "django.db.models.BigAutoField"\n    name = "shop"\n    verbose_name = "Online shop"'
      },
      {
        title: 'Templates inside an app',
        body: 'Templates live in a `templates` directory inside the app, and the directory names build the namespace. A file at `shop/templates/shop/product_list.html` is found by the name `shop/product_list.html`, which keeps two apps from having templates with the same name.',
        code: 'shop/\n  templates/\n    shop/\n      product_list.html\n      product_detail.html\n\n# in a view:\nreturn render(request, "shop/product_list.html", {"products": products})'
      },
      {
        title: 'Namespaces in the URLs',
        body: 'An app usually has its own `urls.py`, and the project includes it under a prefix. The prefix becomes part of the URL, so an app called `shop` included at `shop/` serves its pages under `/shop/`.',
        code: '# mysite/urls.py\nfrom django.urls import include, path\n\nurlpatterns = [\n    path("admin/", admin.site.urls),\n    path("shop/", include("shop.urls")),\n]\n\n# shop/urls.py\nurlpatterns = [\n    path("", views.list_products, name="product_list"),\n    path("<int:pk>/", views.product_detail, name="product_detail"),\n]'
      },
      {
        title: 'The app registry',
        body: 'Django keeps a registry of every installed app and everything it holds: the models, the templates, the translations. The registry is filled while the app registry is being set up, which happens before your code runs, and that is why models have to be imported in `apps.py` or in the module Django names for you.',
        code: '# shop/apps.py\nfrom django.apps import AppConfig\n\nclass ShopConfig(AppConfig):\n    name = "shop"\n\n    def ready(self):\n        from . import signals     # import here, not at the top\n'
      },
      {
        title: 'Signals',
        body: 'A signal is a way for one piece of code to say "when this happens, do that" without either side knowing about the other. Django sends them for the model lifecycle, for requests and for the scheduler, and they are the reason a clean app does not have to import every other app.',
        code: '# shop/signals.py\nfrom django.db.models.signals import post_save\nfrom django.dispatch import receiver\nfrom .models import Product\n\n@receiver(post_save, sender=Product)\ndef announce(sender, instance, created, **kwargs):\n    if created:\n        print(f"New product: {instance.name}")'
      }
    ],
    exam: 'Create an app, name its templates namespace, include its URLs under a prefix and explain what the app registry holds.',
    outcome: 'You can lay a project out by feature and know where Django looks for each piece of an app.'
  },
  'Django · Models': {
    goal: 'Describe the data as classes and let Django build the tables.',
    material: [
      {
        title: 'A model is a table',
        body: 'A model class describes a table: its name, its columns and the relations between it and the other tables. Django derives the table name from the class name, so `Product` becomes `shop_product`. Each field on the class becomes a column, with a type that Django maps to the database.',
        code: 'from django.db import models\n\nclass Product(models.Model):\n    name = models.CharField(max_length=200)\n    price = models.DecimalField(max_digits=10, decimal_places=2)\n    in_stock = models.BooleanField(default=True)\n    created_at = models.DateTimeField(auto_now_add=True)\n\n    class Meta:\n        ordering = ["name"]\n        verbose_name = "product"',
        video: {
          url: 'https://www.youtube.com/watch?v=rHux0gMZ3Eg',
          title: 'Django tutorial for beginners',
          author: 'Programming with Mosh',
          caption: 'The whole framework in one sitting, which is worth watching once before the chapters that go deeper.'
        }
      },
      {
        title: 'The field types',
        body: 'The common ones: `CharField` for short text, `TextField` for long text, `IntegerField` and `DecimalField` for numbers, `BooleanField` for a yes or no, `DateField` and `DateTimeField` for dates, and `EmailField`, `URLField` and `SlugField` for their special forms. `DecimalField` is the right one for money and `FloatField` is the wrong one, because binary floating point cannot represent 0.10 exactly.',
        code: 'name     = models.CharField(max_length=200)\nslug     = models.SlugField(unique=True)\nprice    = models.DecimalField(max_digits=10, decimal_places=2)\nstock    = models.IntegerField(default=0)\nemail    = models.EmailField()\nurl      = models.URLField(blank=True)\nnotes    = models.TextField(blank=True)',
        chart: {
          kind: 'bar',
          title: 'The field types and what they map to',
          caption: 'The Django type decides the column type and the validator that runs when the form is checked.',
          data: [
            { label: 'CharField', value: 1, color: '#65b2ff' },
            { label: 'TextField', value: 1, color: '#95ffa4' },
            { label: 'IntegerField', value: 1, color: '#ffb86c' },
            { label: 'BooleanField', value: 1, color: '#b9a6ff' },
            { label: 'DateTimeField', value: 1, color: '#63f2f1' },
            { label: 'ForeignKey', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Keys and relations',
        body: 'Every model gets a primary key by default. A foreign key holds a reference to a row in another table and gives you the joins for free. `OneToOneField` is a unique reference, used for a profile that belongs to exactly one user. `ManyToManyField` is a link through a third table, which is how tags work.',
        code: 'class Author(models.Model):\n    name = models.CharField(max_length=120)\n\nclass Book(models.Model):\n    title = models.CharField(max_length=200)\n    author = models.ForeignKey(Author, on_delete=models.CASCADE, related_name="books")\n    tags = models.ManyToManyField("Tag", blank=True)\n\nclass Profile(models.Model):\n    user = models.OneToOneField(User, on_delete=models.CASCADE)'
      },
      {
        title: 'What on_delete means',
        body: 'When a row is deleted, the foreign keys pointing at it have to do something. `CASCADE` deletes them too, `PROTECT` refuses the deletion, `SET_NULL` clears the reference and leaves the row, and `SET_DEFAULT` puts a default back. The default is `CASCADE`, and choosing `PROTECT` on an order line is often the safer choice.',
        code: 'on_delete=models.CASCADE     delete the children too\non_delete=models.PROTECT     refuse to delete the parent\non_delete=models.SET_NULL    clear the reference\non_delete=models.SET_DEFAULT  restore the default\non_delete=models.DO_NOTHING  leave it to the database',
        chart: {
          kind: 'pie',
          title: 'What happens to the rows that point at a deleted one',
          caption: 'The choice decides whether the child rows are deleted, kept and made null, or refused outright.',
          data: [
            { label: 'CASCADE — delete them', value: 40, color: '#f92672' },
            { label: 'PROTECT — refuse', value: 25, color: '#ffb86c' },
            { label: 'SET_NULL — keep them', value: 25, color: '#65b2ff' },
            { label: 'SET_DEFAULT', value: 10, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Choices, defaults and null',
        body: 'A `choices` argument limits a field to a fixed set of values, and the value is stored as the short key while the label is what you show. `null=True` means the column can hold SQL NULL, which is different from the empty string. Use `blank=True` for validation in forms and `null=True` for the database column.',
        code: 'STATUS = [("draft", "Draft"), ("live", "Live")]\n\nstatus = models.CharField(max_length=10, choices=STATUS, default="draft")\nsubtitle = models.CharField(max_length=200, blank=True)   # forms\nnote = models.TextField(null=True)                      # database'
      },
      {
        title: 'The methods on a model',
        body: '`__str__` decides how a row prints, and it is what appears in the admin and the shell. A custom method on the model is the right place for a calculation that belongs to the data, rather than in a view or a template.',
        code: 'class Product(models.Model):\n    name = models.CharField(max_length=200)\n    price = models.DecimalField(max_digits=10, decimal_places=2)\n\n    def __str__(self):\n        return self.name\n\n    @property\n    def is_cheap(self):\n        return self.price < 100\n\n    def apply_discount(self, percent):\n        return self.price * (1 - percent / 100)'
      }
    ],
    exam: 'Write a model with a foreign key, a many-to-many field and a `__str__` method, and say what `on_delete=CASCADE` does.',
    outcome: 'You can describe a schema as Python classes and let the framework build the tables.'
  },
  'Django · ORM': {
    goal: 'Read and write data through the model, without writing SQL.',
    material: [
      {
        title: 'The manager',
        body: 'Every model has a manager called `objects`, and the queryset it returns is lazy: nothing is asked of the database until you use the result. A queryset can be filtered, sliced and chained, and the whole chain is turned into one SQL query at the moment you need the values.',
        code: 'all_products = Product.objects.all()\ncheap = Product.objects.filter(price__lt=100)\nordered = Product.objects.order_by("-price")[:10]\n\nprint(cheap.query)   # the SQL it will run'
      },
      {
        title: 'Filters',
        body: '`filter` keeps the rows that match and `exclude` drops them. Both take keyword arguments, and a double underscore is the lookup: `__gt`, `__lt`, `__gte`, `__lte`, `__exact`, `__icontains`, `__in`, `__startswith`, `__isnull`. The lookups chain on relations too.',
        code: 'Product.objects.filter(price__gte=100, in_stock=True)\nProduct.objects.filter(name__icontains="shirt")\nProduct.objects.filter(category__name="Outerwear")\nProduct.objects.filter(created_at__year=2026)\nProduct.objects.exclude(stock=0)'
      },
      {
        title: 'Getting one row',
        body: '`get` returns exactly one row and raises `DoesNotExist` when there is none and `MultipleObjectsReturned` when there is more than one. `first` and `last` return a row or `None` and never raise. When you expect exactly one, `get` is the honest choice because the error tells you what went wrong.',
        code: 'Product.objects.get(slug="cotton-shirt")     # exactly one or an error\nProduct.objects.first()                  # the earliest by ordering\nProduct.objects.last()                   # the latest\nProduct.objects.filter(slug="x").exists()   # a yes or no'
      },
      {
        title: 'Writing rows',
        body: '`create` makes a row and saves it in one call. `get_or_create` returns the existing row or makes it, which is the safe way to handle a form that might be submitted twice. `update` changes many rows at once and returns the number it changed, and `delete` removes them.',
        code: 'product = Product.objects.create(name="Shirt", price=1200, slug="shirt")\n\nobj, created = Product.objects.get_or_create(slug="shirt", defaults={"name": "Shirt"})\n\nProduct.objects.filter(in_stock=False).update(in_stock=True)\nProduct.objects.filter(stock=0).delete()'
      },
      {
        title: 'Aggregation and grouping',
        body: '`count` counts, and the others roll a column up: `Sum`, `Avg`, `Min` and `Max`. `values` groups the rows by one or more fields and returns a list of dictionaries. Together they are how you ask for a total, an average or a breakdown.',
        code: 'from django.db.models import Avg, Sum, Max, Count\n\nProduct.objects.count()\nProduct.objects.aggregate(total=Sum("price"), average=Avg("price"))\n\nProduct.objects.values("category__name").annotate(\n    total=Sum("price"),\n    count=Count("id")\n).order_by("-total")'
      },
      {
        title: 'Lookups that span relations',
        body: 'A double underscore also crosses a relation, so you can filter on a field of a related row, or on a field of a row two relations away. The `select_related` and `prefetch_related` options fetch the related rows in the same query or in extra queries, which removes the N+1 problem where a loop of items causes one query each.',
        code: 'Book.objects.filter(author__country="BD")\nBook.objects.filter(reviews__rating__gte=4).distinct()\n\n# without this: one extra query per book\nbooks = Book.objects.all()\nfor book in books:\n    print(book.author.name)\n\n# with it: the authors come back in the same query\nbooks = Book.objects.select_related("author")'
      }
    ],
    exam: 'Write a query that filters on a price range, counts the rows and groups them by a related field, and explain what select_related saves.',
    outcome: 'You can read and write any data in the database through the ORM, and you know which queries to avoid.'
  },
  'Django · Admin': {
    goal: 'Get a working administration interface without writing one.',
    material: [
      {
        title: 'What the admin site is',
        body: 'The admin site is a Django application that reads your models and builds an interface for them: lists with filters and search, and forms for creating and editing rows. It is the reason the admin chapter comes so early, because it is often the largest thing you get for free.',
        code: 'INSTALLED_APPS = [\n    "django.contrib.admin",\n    "django.contrib.auth",\n    "django.contrib.contenttypes",\n    "django.contrib.sessions",\n    "django.contrib.messages",\n    "django.contrib.staticfiles",\n]\n\npython manage.py createsuperuser'
      },
      {
        title: 'Registering a model',
        body: 'One line makes a model appear in the admin. Registering it in the app\'s own `admin.py` keeps the admin code with the app it belongs to, and Django finds that file automatically when the app starts.',
        code: '# shop/admin.py\nfrom django.contrib import admin\nfrom .models import Product\n\nadmin.site.register(Product)'
      },
      {
        title: 'A custom admin',
        body: 'A `ModelAdmin` subclass controls the list page: which columns show, which are searchable, which filter the list, and how the form is laid out. The `list_display`, `list_filter` and `search_fields` attributes do most of the work and cost almost nothing to write.',
        code: '@admin.register(Product)\nclass ProductAdmin(admin.ModelAdmin):\n    list_display = ("name", "price", "in_stock", "created_at")\n    list_filter = ("in_stock", "category")\n    search_fields = ("name", "sku")\n    ordering = ("-created_at",)\n    list_editable = ("price", "in_stock")'
      },
      {
        title: 'Actions and inlines',
        body: 'An action is a function that runs over the selected rows, which is how you do a bulk operation. An inline class shows the related rows on the parent\'s page, so a product and its variants are edited in one place.',
        code: 'class ProductAdmin(admin.ModelAdmin):\n    actions = ["make_cheap"]\n\n    @admin.action(description="Mark selected as in stock")\n    def make_cheap(self, request, queryset):\n        queryset.update(in_stock=True)\n\nclass VariantInline(admin.TabularInline):\n    model = Variant\n    extra = 1'
      },
      {
        title: 'The groups and permissions',
        body: 'The admin is permission-driven. `has_add_permission`, `has_change_permission` and `has_delete_permission` on the admin class decide what each user may do, and they can check the user as well as the object, so a rule can be per user rather than per group.',
        code: 'class ProductAdmin(admin.ModelAdmin):\n    def has_delete_permission(self, request, obj=None):\n        return request.user.is_superuser\n\n    def get_readonly_fields(self, request, obj=None):\n        if obj and obj.locked:\n            return ("price",)\n        return ()'
      },
      {
        title: 'Changing the site',
        body: 'The admin templates can be overridden by putting a template with the same path in a `templates/admin` directory. The site header and title come from the template, and the admin URLs are namespaced, so `reverse("admin:index")` links to them.',
        code: '# templates/admin/base_site.html\n{% block title %}{{ title }} · IMON Admin{% endblock %}\n{% block branding %}<h1>IMON Admin</h1>{% endblock %}\n\nreverse("admin:index")   reverse("admin:shop_product_changelist")'
      }
    ],
    exam: 'Register a model, write a ModelAdmin with a search field and a filter, and say how the admin decides what a user may do.',
    outcome: 'You have a working administration interface for your data without writing a single view.'
  },
  'Django · Forms': {
    goal: 'Collect input safely, with validation on both sides.',
    material: [
      {
        title: 'A plain form',
        body: 'A form is a class that describes the fields and the rules. Each field has a label, a widget and a set of validators, and the form knows how to clean the input into usable values. Declaring the fields in one list is much better than pulling values out of the request by hand.',
        code: 'from django import forms\n\nclass ContactForm(forms.Form):\n    name = forms.CharField(max_length=120, label="Your name")\n    email = forms.EmailField()\n    message = forms.CharField(widget=forms.Textarea, min_length=10)'
      },
      {
        title: 'A model form',
        body: 'A `ModelForm` builds the fields from a model, so the form and the model cannot drift apart. The `Meta` class names the model and the fields to include, and the save method writes the row and returns the instance.',
        code: 'class ProductForm(forms.ModelForm):\n    class Meta:\n        model = Product\n        fields = ["name", "price", "category", "in_stock"]\n        widgets = {\n            "name": forms.TextInput(attrs={"class": "form-control"}),\n            "price": forms.NumberInput(attrs={"step": "0.01"}),\n        }\n\n    def clean_price(self):\n        price = self.cleaned_data["price"]\n        if price < 0:\n            raise forms.ValidationError("The price cannot be negative.")\n        return price'
      },
      {
        title: 'Validating',
        body: '`is_valid` runs every validator and every `clean_<field>` method, and the result is in `cleaned_data`. It has to be called before you read that dict, because until it is, the form has not checked anything. `errors` holds the messages, keyed by field.',
        code: 'form = ProductForm(request.POST)\nif form.is_valid():\n    product = form.save()\n    return redirect("product_list")\nelse:\n    return render(request, "shop/product_form.html", {"form": form})'
      },
      {
        title: 'Rendering the form',
        body: 'The template can walk the fields itself, or you can let Django do it with `{{ form.as_p }}` for a paragraph per field or `{{ form.as_div }}` for the modern default. Writing the loop by hand gives you control over the markup and the error placement.',
        code: '{% for field in form %}\n  <div class="field">\n    {{ field.label_tag }}\n    {{ field }}\n    {% if field.errors %}<p class="error">{{ field.errors }}</p>{% endif %}\n  </div>\n{% endfor %}\n\n{# or simply: #}\n{{ form.as_p }}'
      },
      {
        title: 'Widgets and the field classes',
        body: 'A widget is how the field is drawn in HTML: `TextInput`, `PasswordInput`, `Textarea`, `Select`, `CheckboxInput`, `HiddenInput`. The `attrs` dictionary adds HTML attributes to it, which is where you put the class and the placeholder. A `ChoiceField` gives a dropdown from a list of choices or from a related model.',
        code: 'nickname = forms.CharField(\n    widget=forms.TextInput(attrs={"placeholder": "Your name", "class": "input"})\n)\n\ncategory = forms.ChoiceField(choices=Category.objects.values_list("id", "name"))\n\npublished = forms.BooleanField(required=False, label="Publish now")'
      },
      {
        title: 'Files and the form prefix',
        body: 'A `FileField` on the form needs the request to have `FILES` as well as `POST`, so the form is built from both. When more than one form is on a page, the `prefix` argument keeps their submitted values apart.',
        code: 'class UploadForm(forms.Form):\n    document = forms.FileField()\n\nform = UploadForm(request.POST, request.FILES)\n\n# two forms on one page:\nform = LoginForm(request.POST, prefix="login")\nother = SignupForm(request.POST, prefix="signup")'
      }
    ],
    exam: 'Write a ModelForm with a custom clean method, say when you must call is_valid, and explain what a widget is.',
    outcome: 'You can collect input through a form that validates it and writes it to the database in one safe step.'
  },
  'Django · Views': {
    goal: 'Handle a request and produce a response.',
    material: [
      {
        title: 'A function view',
        body: 'A view is any callable that takes a request and returns a response. The simplest one returns `HttpResponse` with a string. The `render` shortcut builds the response from a template and a context dictionary in one call, which is what most views need.',
        code: 'from django.shortcuts import render\nfrom django.http import HttpResponse\n\ndef home(request):\n    return HttpResponse("Hello, IMON")\n\ndef product_list(request):\n    products = Product.objects.all()\n    return render(request, "shop/product_list.html", {"products": products})'
      },
      {
        title: 'Class based views',
        body: 'A class based view puts the same steps in a fixed order and lets you override one of them. `ListView` fetches the rows and passes them to the template as `object_list`, `DetailView` fetches one by the URL parameter, and `FormView` handles the form.',
        code: 'from django.views.generic import ListView, DetailView\n\nclass ProductListView(ListView):\n    model = Product\n    template_name = "shop/product_list.html"\n    context_object_name = "products"\n    paginate_by = 20\n\nclass ProductDetailView(DetailView):\n    model = Product\n    template_name = "shop/product_detail.html"'
      },
      {
        title: 'Getting the URL parameters',
        body: 'A named group in the URL arrives in `kwargs`. A view that takes a keyword argument receives it, and a class based view reads it from `self.kwargs` and uses it in `get_queryset` to narrow the rows down.',
        code: '# urls.py\npath("<int:pk>/", views.ProductDetailView.as_view(), name="product_detail")\n\nclass ProductDetailView(DetailView):\n    model = Product\n\n    def get_queryset(self):\n        return Product.objects.filter(in_stock=True)'
      },
      {
        title: 'Responding',
        body: 'A redirect sends the browser to another URL, which is the right answer after a form has been posted, so a refresh does not post it again. `get_object_or_404` raises the not-found page when a row is missing, and `HttpResponseNotAllowed` is what you return for a method the view does not handle.',
        code: 'from django.shortcuts import redirect, get_object_or_404\n\ndef create(request):\n    if request.method != "POST":\n        return HttpResponseNotAllowed(["POST"])\n    form = ProductForm(request.POST)\n    if form.is_valid():\n        form.save()\n        return redirect("product_list")\n    return render(request, "shop/product_form.html", {"form": form})'
      },
      {
        title: 'The method decorators',
        body: 'The decorators say which HTTP methods a view handles and give you the request as an argument. `require_http_methods` lists the methods that are allowed, `require_GET` and `require_POST` name one, and `login_required` sends an unauthenticated visitor to the login page.',
        code: 'from django.views.decorators.http import require_POST, require_GET\nfrom django.contrib.auth.decorators import login_required\n\n@require_GET\ndef product_list(request):\n    ...\n\n@require_POST\n@login_required\ndef delete_product(request, pk):\n    ...'
      },
      {
        title: 'JSON and the API views',
        body: 'A view that returns JSON does not need a template at all. `JsonResponse` encodes a dictionary, and `get_object_or_404` still works. For a full API, the REST framework provides the same class based views with the serialisation already handled.',
        code: 'from django.http import JsonResponse\n\ndef api_products(request):\n    products = list(Product.objects.values("id", "name", "price"))\n    return JsonResponse({"count": len(products), "results": products})\n\n# from rest_framework.response import Response\n# from rest_framework.views import APIView'
      }
    ],
    exam: 'Write a function view that handles a form post and redirects on success, and say what a class based view gives you.',
    outcome: 'You can turn a URL into a response and choose the right style of view for the job.'
  },
  'Django · Templates': {
    goal: 'Write the page, and keep it out of the view.',
    material: [
      {
        title: 'The template language',
        body: 'A template is HTML with three kinds of tag: `{{ }}` puts a value in, `{% %}` does something, and `{##  ##}` is a comment. The values come from the context dictionary the view passed, and anything not in it renders as an empty string rather than breaking the page.',
        code: '<h1>{{ product.name }}</h1>\n<p>{{ product.price }} BDT</p>\n{% if product.in_stock %}<span>In stock</span>{% endif %}\n\n{# this comment does not reach the browser #}'
      },
      {
        title: 'The filter syntax',
        body: 'A filter is a pipe. It takes the value on the left and changes it: `upper`, `lower`, `title`, `capfirst`, `date`, `time`, `length`, `truncatechars`, `linebreaks`, `default` and `yesno`. They chain, so `{{ text|lower|truncatechars:30 }}` does both.',
        code: '{{ name|upper }}\n{{ created|date:"j M Y" }}\n{{ bio|truncatechars:140 }}\n{{ summary|default:"Nothing here yet" }}\n{{ is_live|yesno:"Live,Not live" }}\n{{ items|length }}'
      },
      {
        title: 'Loops',
        body: 'The `for` tag walks a list and `{% empty %}` covers the case where there is nothing in it. Inside the loop, `forloop.counter` counts from one, `forloop.counter0` from zero, and `forloop.first` and `forloop.last` mark the ends.',
        code: '{% for product in products %}\n  <li>{{ forloop.counter }}. {{ product.name }}</li>\n  {% empty %}\n  <li>No products yet.</li>\n{% endfor %}\n\n{% for product in products %}\n  {% if forloop.first %}class="first"{% endif %}\n{% endfor %}'
      },
      {
        title: 'Inheritance',
        body: 'A child template extends a base one and fills in the blocks the base defines. The base holds the layout and the blocks; the child holds the content. The `{{ block }}` tag in the base can have default content that the child overrides.',
        code: '<!-- base.html --}\n<html>\n  <head><title>{% block title %}IMON{% endblock %}</title></head>\n  <body>\n    {% block content %}Nothing here yet.{% endblock %}\n  </body>\n</html>\n\n<!-- product_list.html --}\n{% extends "shop/base.html" %}\n{% block title %}Products{% endblock %}\n{% block content %}\n  <h1>Products</h1>\n{% endblock %}'
      },
      {
        title: 'Including and the humanising filters',
        body: 'The `include` tag brings in another template, which is how a small piece of markup is shared without inheritance. `{% url %}` builds a URL from a named route and `{% static %}` builds the path of a static file. Both are better than writing the path by hand, because a change to the URL pattern is then picked up automatically.',
        code: '{% include "shop/_product_row.html" with product=product %}\n\n<a href="{% url \'shop:product_detail\' pk=product.pk %}">Detail</a>\n<img src="{% static \'img/logo.svg\' %}" alt="IMON">\n\n{# humanise a value for the reader #}\n{{ product.created|date:"j M Y" }}\n{{ product.price|floatformat:0 }}'
      },
      {
        title: 'The tags you will need',
        body: 'The `if` tag compares with `==`, `!=`, `<`, `>`, `{% if x and y %}`, `{% if not x %}` and `{% if x is None %}`. `{% with %}` gives a value a name for a block, `{% cycle %}` alternates between values, and `{% now %}` puts the current time in the page.',
        code: '{% if user.is_authenticated and product.in_stock %}\n  <button>Buy</button>\n{% elif product.stock < 5 %}\n  <p>Only {{ product.stock }} left</p>\n{% endif %}\n\n{% with total=product.price|add:cart.total %}\n  <p>Total: {{ total }}</p>\n{% endwith %}'
      }
    ],
    exam: 'Write a child template that extends a base one and fills in a block, and say what the pipe character does in a template.',
    outcome: 'You can keep the markup in the template and the logic in the view, with neither one growing into the other.'
  },
  'Django · URLs': {
    goal: 'Map a URL to a view and build URLs back again.',
    material: [
      {
        title: 'The root URL list',
        body: 'The project\'s `urls.py` holds the top level list and includes the lists of the apps. A URL pattern has a route, a view, and a name. The name is what matters, because it is what lets you build the URL without knowing the route.',
        code: '# mysite/urls.py\nfrom django.urls import path, include\nfrom django.contrib import admin\n\nurlpatterns = [\n    path("admin/", admin.site.urls),\n    path("shop/", include("shop.urls")),\n    path("", include("blog.urls")),\n]'
      },
      {
        title: 'The path converters',
        body: 'A converter says what kind of value a part of the route holds. `str` matches any text without a slash, `int` matches the digits, `slug` matches letters, digits, hyphens and underscores, `uuid` matches a UUID, and `path` matches anything including slashes.',
        code: 'urlpatterns = [\n    path("", views.list_products, name="product_list"),\n    path("<int:pk>/", views.detail, name="product_detail"),\n    path("<slug:slug>/", views.by_slug, name="product_by_slug"),\n    path("<uuid:id>/", views.detail, name="product_by_uuid"),\n    path("docs/<path:rest>", views.docs, name="docs"),\n]'
      },
      {
        title: 'Reverse',
        body: '`reverse` turns a name and its arguments back into a URL, and `redirect` accepts the same pair. This is the right way to build a link, because a change to the route is then picked up everywhere at once. Hard-coding a path is how a site ends up with broken links.',
        code: 'from django.urls import reverse, redirect\n\nurl = reverse("shop:product_detail", args=[product.pk])\nurl = reverse("shop:product_by_slug", kwargs={"slug": "cotton-shirt"})\n\nreturn redirect("shop:product_list")'
      },
      {
        title: 'The app namespace',
        body: 'An included app can have its own namespace, which is written as `app_name = "shop"` in the app\'s `urls.py`. The name then becomes `shop:product_list`, which stops two apps having a route with the same name.',
        code: '# shop/urls.py\napp_name = "shop"\n\nurlpatterns = [\n    path("", views.list_products, name="product_list"),\n]\n\n# then:\nreverse("shop:product_list")\n{% url \'shop:product_list\' %}'
      },
      {
        title: 'Arguments in the URL',
        body: 'A view that takes extra arguments names them in the pattern. The order in the route does not have to match the order in the view, because the view is called with keyword arguments. A default in the pattern makes an optional part of the route.',
        code: 'path("<int:year>/<int:month>/", views.archive, name="archive"),\npath("page/<int:page>/", views.paged, name="paged"),\n\ndef archive(request, month, year):\n    return render(request, "shop/archive.html", {"month": month, "year": year})\n\ndef paged(request, page=1):\n    ...'
      },
      {
        title: 'Where the URL is chosen',
        body: 'The URL pattern decides which view runs, and the view decides what it renders. Keeping the two apart means one view can be reached at more than one URL and one URL can be handled by a different view later without touching the other. This is the same separation as a view and a template.',
        code: '# urls.py  ->  which view\npath("sale/", views.sale, name="sale")\n\n# views.py  ->  what it shows\ndef sale(request):\n    products = Product.objects.filter(on_sale=True)\n    return render(request, "shop/product_list.html", {"products": products})\n\n# one view, two URLs:\npath("old-shop/", views.product_list, name="old_list")'
      }
    ],
    exam: 'Write a URL pattern with a converter and a name, and say why you build links with reverse instead of writing the path.',
    outcome: 'You can add a page to the site and link to it in a way that keeps working when the route changes.'
  },
  'Django · Middleware': {
    goal: 'Run your own code around every request, and understand the ones already there.',
    material: [
      {
        title: 'What a middleware is',
        body: 'A middleware is a callable that gets the request before the view and the response after it. It can change the request, change the response, or refuse the request entirely. The list in `MIDDLEWARE` is the order they run in, and the order is the order of the requests as well.',
        code: '# settings.py\nMIDDLEWARE = [\n    "django.middleware.security.SecurityMiddleware",\n    "django.contrib.sessions.middleware.SessionMiddleware",\n    "django.middleware.common.CommonMiddleware",\n    "django.middleware.csrf.CsrfViewMiddleware",\n    "django.contrib.auth.middleware.AuthenticationMiddleware",\n    "django.contrib.messages.middleware.MessageMiddleware",\n    "django.middleware.clickjacking.XFrameOptionsMiddleware",\n]'
      },
      {
        title: 'The new-style middleware',
        body: 'The modern form is a class with an `__init__` that takes the next handler and a `__call__` that does the work. The class form lets the middleware be configured with settings, which the old function form could not.',
        code: 'class TimingMiddleware:\n    def __init__(self, get_response):\n        self.get_response = get_response\n\n    def __call__(self, request):\n        start = time.monotonic()\n        response = self.get_response(request)\n        duration = time.monotonic() - start\n        response["X-Response-Time"] = f"{duration:.3f}s"\n        return response'
      },
      {
        title: 'The order matters',
        body: 'The request travels down the list and the response travels back up it. `SessionMiddleware` has to come before `AuthenticationMiddleware`, because the authentication middleware reads the user out of the session, and the session has to be there first. `SecurityMiddleware` has to be first, so the security headers are applied to every response.',
        code: 'request  ->  Security -> Session -> Auth -> ... -> View\nresponse <-  Security <- Session <- Auth <- ... <- View\n\nSession before Auth, or there is no user to authenticate.',
        chart: {
          kind: 'bar',
          title: 'The order the middleware runs in',
          caption: 'The request goes down the list and the response comes back up it, so the first middleware is the outermost one.',
          data: [
            { label: '1 — Security', value: 1, color: '#65b2ff' },
            { label: '2 — Session', value: 2, color: '#95ffa4' },
            { label: '3 — Common', value: 3, color: '#ffb86c' },
            { label: '4 — Csrf', value: 4, color: '#b9a6ff' },
            { label: '5 — Authentication', value: 5, color: '#63f2f1' },
            { label: '6 — Message', value: 6, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The ones that are already there',
        body: 'The security middleware sets the headers that stop a browser doing things it should not. The common middleware redirects a request that is missing the trailing slash, and serves the file for an `APPEND_SLASH` URL. The CSRF middleware checks the token on every POST, and that check is why the `{% csrf_token %}` tag has to be in every form.',
        code: '# the CSRF token in the form:\n<form method="post">\n  {% csrf_token %}\n  {{ form.as_p }}\n  <button type="submit">Save</button>\n</form>\n\n# and in a fetch:\nfetch(url, { method: "POST", headers: { "X-CSRFToken": getCookie("csrftoken") }, body })'
      },
      {
        title: 'Writing your own',
        body: 'A middleware is the right place for something that applies to every request: a request id in the logs, a header, a check for a maintenance flag, or a simple redirect. It should be cheap, because it runs on every single request.',
        code: 'class RequestIdMiddleware:\n    def __init__(self, get_response):\n        self.get_response = get_response\n\n    def __call__(self, request):\n        request.request_id = uuid.uuid4().hex\n        response = self.get_response(request)\n        response["X-Request-Id"] = request.request_id\n        return response\n\nMIDDLEWARE = ["shop.middleware.RequestIdMiddleware", ...]'
      },
      {
        title: 'Where to add it',
        body: 'To add a middleware, write the class and put its dotted path in the `MIDDLEWARE` list. The path is the module and the class name, which is how Django imports it. Placing it above or below the built-in ones decides whether it sees the session and the authenticated user.',
        code: 'MIDDLEWARE = [\n    "shop.middleware.RequestIdMiddleware",      # before: sees no session\n    "django.contrib.sessions.middleware.SessionMiddleware",\n    "django.contrib.auth.middleware.AuthenticationMiddleware",\n    "shop.middleware.AuditMiddleware",            # after: sees the user\n]'
      }
    ],
    exam: 'Say what a middleware does, name the order two of the built-in ones have to be in, and write a middleware that adds a header.',
    outcome: 'You can add a piece of behaviour that applies to every request, and you know where in the chain it belongs.'
  },
  'Django · Testing': {
    goal: 'Check that the code keeps working, automatically.',
    material: [
      {
        title: 'The two kinds of test',
        body: 'A unit test checks one thing in isolation: a model method, a form, a helper function. A view test goes through the whole stack: it sends a request, the router finds the view, the view runs, the template renders and the response comes back. The second kind catches far more, and it is slower.',
        code: 'from django.test import TestCase\nfrom .models import Product\n\nclass ProductModelTests(TestCase):\n    def test_str_returns_the_name(self):\n        product = Product.objects.create(name="Shirt", price=100)\n        self.assertEqual(str(product), "Shirt")',
        chart: {
          kind: 'bar',
          title: 'The two kinds of test',
          caption: 'A unit test checks one piece in isolation; a functional test checks the whole request through the stack.',
          data: [
            { label: 'Unit', value: 1, color: '#65b2ff' },
            { label: 'Functional', value: 1, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The test client',
        body: 'The test client sends requests without a server. `self.client.get(url)` makes a GET and gives you a response, and the response has the status code, the content and the context that the template was given. It is the fastest way to test a view.',
        code: 'class ProductViewTests(TestCase):\n    def test_list_shows_the_products(self):\n        Product.objects.create(name="Shirt", price=100)\n        response = self.client.get("/shop/")\n        self.assertEqual(response.status_code, 200)\n        self.assertContains(response, "Shirt")\n        self.assertTemplateUsed(response, "shop/product_list.html")'
      },
      {
        title: 'Posting a form',
        body: 'Posting follows the same pattern, and the data has to be a dictionary. A response that redirects has status 302, and following the redirect is done with `follow=True` so the test sees the page after the redirect.',
        code: 'response = self.client.post("/shop/new/", {\n    "name": "Shirt",\n    "price": "100.00",\n})\nself.assertEqual(response.status_code, 302)\nself.assertTrue(Product.objects.filter(name="Shirt").exists())\n\nresponse = self.client.post("/shop/new/", data, follow=True)\nself.assertContains(response, "Shirt")'
      },
      {
        title: 'The assertions',
        body: '`assertEqual` compares two values, `assertTrue` and `assertFalse` check a condition, `assertContains` looks for text in a response, `assertRedirects` checks that a URL leads where it should and `assertRaises` checks that an error is thrown. The message is the third argument and shows up when the test fails.',
        code: 'self.assertEqual(response.status_code, 200)\nself.assertEqual(Product.objects.count(), 1)\nself.assertTrue(product.in_stock)\nself.assertContains(response, "Shirt")\nself.assertRedirects(response, "/shop/")\nself.assertRaises(ValueError, Product.objects.create, name="")'
      },
      {
        title: 'Fixtures and the test database',
        body: 'Every test runs in its own database, created from the migrations and thrown away afterwards, so tests never touch the real data. A fixture is a set of rows loaded into the test database, and it is the way to give a test the rows it needs.',
        code: '# fixtures/products.json\n[\n  { "model": "shop.product", "pk": 1,\n    "fields": { "name": "Shirt", "price": "100.00" } }\n]\n\nclass TestCase(TestCase):\n    fixtures = ["products.json"]\n\n    def test_count(self):\n        self.assertEqual(Product.objects.count(), 1)'
      },
      {
        title: 'Running the tests',
        body: 'The test runner is a management command. Without a name it runs everything, and with a name it runs the tests whose name contains that string. The `--keepdb` flag keeps the test database between runs, which makes a large suite much faster.',
        code: 'python manage.py test\npython manage.py test shop\npython manage.py test shop.tests.ProductModelTests\npython manage.py test --keepdb\npython manage.py test --verbosity 2'
      }
    ],
    exam: 'Write a test that creates a row and a test that posts a form and checks the redirect, and say how the test database is protected.',
    outcome: 'You can write tests that catch a break before a user does.'
  },
  'Django · REST framework': {
    goal: 'Serve the same data over HTTP as JSON.',
    material: [
      {
        title: 'What the framework adds',
        body: 'The REST framework turns your models into JSON and gives you the same class based views for that. It also adds browsable interfaces, authentication, throttling and pagination, which is why most Django APIs use it rather than hand-written views.',
        code: 'INSTALLED_APPS = [\n    ...,\n    "rest_framework",\n]\n\nREST_FRAMEWORK = {\n    "DEFAULT_PERMISSION_CLASSES": [\n        "rest_framework.permissions.IsAuthenticated",\n    ],\n    "DEFAULT_PAGINATION_CLASS":\n        "rest_framework.pagination.PageNumberPagination",\n    "PAGE_SIZE": 20,\n}'
      },
      {
        title: 'The serializer',
        body: 'A serializer describes which fields go out and which come in, and it validates the input on the way in. A `ModelSerializer` builds the fields from the model, and the `read_only_fields` list says which fields the client may not set.',
        code: 'from rest_framework import serializers\nfrom .models import Product\n\nclass ProductSerializer(serializers.ModelSerializer):\n    class Meta:\n        model = Product\n        fields = ["id", "name", "price", "in_stock", "created_at"]\n        read_only_fields = ["id", "created_at"]\n\n    def validate_price(self, value):\n        if value < 0:\n            raise serializers.ValidationError("The price cannot be negative.")\n        return value',
        chart: {
          kind: 'bar',
          title: 'What a serializer does for a model',
          caption: 'The serializer is the mirror of the model: it decides which fields cross the boundary and in what form.',
          data: [
            { label: 'Fields', value: 1, color: '#65b2ff' },
            { label: 'Validation', value: 1, color: '#95ffa4' },
            { label: 'Conversion', value: 1, color: '#ffb86c' },
            { label: 'Nested objects', value: 1, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'The views and the router',
        body: 'The generic views do the list, detail, create, update and delete for you. A router registers a viewset under a prefix and builds the URLs, and the whole set of URLs then appears under one prefix.',
        code: 'from rest_framework import generics\nfrom rest_framework.routers import DefaultRouter\n\nclass ProductList(generics.ListCreateAPIView):\n    queryset = Product.objects.all()\n    serializer_class = ProductSerializer\n\nclass ProductDetail(generics.RetrieveUpdateDestroyAPIView):\n    queryset = Product.objects.all()\n    serializer_class = ProductSerializer\n\nrouter = DefaultRouter()\nrouter.register(r"products", ProductViewSet)'
      },
      {
        title: 'The viewset',
        body: 'A viewset puts the list, create, retrieve, update and delete actions in one class, and the router gives each of them a URL. It is the shortest way to build a full CRUD API, and the permission classes say who may do what.',
        code: 'from rest_framework import viewsets\nfrom rest_framework.decorators import action\n\nclass ProductViewSet(viewsets.ModelViewSet):\n    queryset = Product.objects.all()\n    serializer_class = ProductSerializer\n\n    @action(detail=True, methods=["post"])\n    def restock(self, request, pk=None):\n        product = self.get_object()\n        product.stock += 10\n        product.save()\n        return Response({"stock": product.stock})'
      },
      {
        title: 'The router in the URLs',
        body: 'The router is included in the root URL list, and it makes both the API URLs and the browsable interface. The trailing slash matters, because the router builds the URLs with one.',
        code: '# mysite/urls.py\nfrom rest_framework.routers import DefaultRouter\nfrom shop.views import ProductViewSet\n\nrouter = DefaultRouter()\nrouter.register(r"products", ProductViewSet)\n\nurlpatterns = [\n    path("api/", include(router.urls)),\n]\n\n# GET /api/products/   list\n# GET /api/products/1/ detail\n# POST /api/products/  create'
      },
      {
        title: 'Filtering, permissions and the browsable API',
        body: 'The browsable interface is a web page that shows the data and lets you make requests, which is enormously useful while you are building. Filtering comes from a filter backend, and permissions are attached to the view or the serializer.',
        code: 'from rest_framework.filters import SearchFilter\n\nclass ProductViewSet(viewsets.ModelViewSet):\n    queryset = Product.objects.all()\n    serializer_class = ProductSerializer\n    filter_backends = [SearchFilter]\n    search_fields = ["name"]\n    permission_classes = [IsAuthenticated]\n\n# GET /api/products/?search=shirt'
      }
    ],
    exam: 'Write a serializer and a viewset, register the viewset with a router and name the URLs it creates.',
    outcome: 'You can serve your Django data as a JSON API with filtering, permissions and pagination.'
  }
};
