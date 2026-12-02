/**
 * The Django track.
 *
 * The exercises follow the w3schools Django topic list: the setup of a
 * project first, then the apps and the models, then the ORM that reads
 * and writes the data, then the parts that put it on the web — the
 * admin site, the forms, the views, the templates, the URL
 * configuration, the middleware and the static files — and finally the
 * testing and the REST framework.
 *
 * Every answer is real Django: `models.Model`, `objects.filter`,
 * `path`, `TemplateView`, `ModelForm` and the rest. The identifiers are
 * matched as whole words and the shapes are matched as patterns, so a
 * blank editor never passes and a hint in a comment never counts.
 */

import { exercise, writeTrack } from './language-track-lib.mjs';

const L = 'python';
const C = 'Django · ';

const exercises = [
  /* -- the setup ---------------------------------------------------- */

  exercise({
    id: 'django-01-create-a-project',
    solution: "django-admin startproject mysite .", title: 'Create a Django project', chapter: C + 'Setup', language: L, xp: 15,
    brief: 'A Django project starts with the `django-admin startproject` command. Write the command that creates a project named `mysite` in the current directory, using the `django-admin` program and the `startproject` subcommand.',
    words: ['django-admin', 'startproject', 'mysite'], shapes: ['django-admin\\s+startproject\\s+mysite']
  }),
  exercise({
    id: 'django-02-list-the-installed-apps',
    solution: "INSTALLED_APPS += [\"blog\"]", title: 'List the installed apps', chapter: C + 'Setup', language: L, xp: 20,
    brief: 'Django only knows about the apps named in `INSTALLED_APPS`. Add an entry called `blog` to the `INSTALLED_APPS` list in `settings.py`, so the `blog` application is loaded when the project starts.',
    words: ['INSTALLED_APPS', 'blog'], shapes: ['INSTALLED_APPS\\s*\\+?=']
  }),
  exercise({
    id: 'django-03-set-the-database',
    solution: "DATABASES = {\"default\": {\"ENGINE\": \"django.db.backends.sqlite3\", \"NAME\": \"db.sqlite3\"}}", title: 'Point the project at a database', chapter: C + 'Setup', language: L, xp: 20,
    brief: 'The database a project uses is named in the `DATABASES` setting. Write the `DATABASES` dictionary in `settings.py` with an `ENGINE` of `django.db.backends.sqlite3` and a `NAME` of `db.sqlite3`.',
    words: ['DATABASES', 'ENGINE', 'sqlite3', 'NAME'], shapes: ['DATABASES\\s*=\\s*\\{', 'db\\.sqlite3']
  }),
  exercise({
    id: 'django-04-create-an-app',
    solution: "python manage.py startapp blog", title: 'Create an app', chapter: C + 'Apps', language: L, xp: 20,
    brief: 'Every piece of a Django project lives in an app. Write the command that uses `manage.py` to create an app named `blog`, using the `startapp` management command.',
    words: ['manage', 'startapp', 'blog'], shapes: ['manage\\.py\\s+startapp\\s+blog']
  }),
  exercise({
    id: 'django-05-write-the-app-config',
    solution: "from django.apps import AppConfig\n\nclass BlogConfig(AppConfig):\n    name = \"blog\"", title: 'Name the app in its config', chapter: C + 'Apps', language: L, xp: 20,
    brief: 'Every app has an `AppConfig` class that gives it a readable name. Write a class called `BlogConfig` in `apps.py` that inherits from `AppConfig`, and set its `name` to `blog`.',
    words: ['BlogConfig', 'AppConfig', 'name', 'blog'], shapes: ['class\\s+BlogConfig\\s*\\(AppConfig\\)', 'name\\s*=\\s*[\'"]blog[\'"]']
  }),

  /* -- models ------------------------------------------------------- */

  exercise({
    id: 'django-06-create-a-model',
    solution: "from django.db import models\n\nclass Post(models.Model):\n    title = models.CharField(max_length=200)", title: 'Create a model', chapter: C + 'Models', language: L, xp: 20,
    brief: 'A model is a class that inherits from `models.Model`. Write a class called `Post` in `models.py` that inherits from `models.Model` and gives it a `title` field made with `CharField` of length 200.',
    words: ['Post', 'Model', 'CharField', 'title'], shapes: ['class\\s+Post\\s*\\(models\\.Model\\)', 'title\\s*=\\s*models\\.CharField\\s*\\(']
  }),
  exercise({
    id: 'django-07-add-a-foreign-key',
    solution: "from django.db import models\n\nclass Comment(models.Model):\n    post = models.ForeignKey(\"Post\", on_delete=models.CASCADE)", title: 'Add a foreign key', chapter: C + 'Models', language: L, xp: 25,
    brief: 'A comment belongs to a post, so it holds a `ForeignKey` to it. Write a class called `Comment` in `models.py` that inherits from `models.Model` and has a `post` field made with `models.ForeignKey` pointing at `Post`.',
    words: ['Comment', 'ForeignKey', 'Post', 'post'], shapes: ['class\\s+Comment\\s*\\(models\\.Model\\)', 'post\\s*=\\s*models\\.ForeignKey\\s*\\(']
  }),
  exercise({
    id: 'django-08-add-a-many-to-many-field',
    solution: "from django.db import models\n\nclass Post(models.Model):\n    tags = models.ManyToManyField(\"Tag\")", title: 'Add a many to many field', chapter: C + 'Models', language: L, xp: 25,
    brief: 'Many posts can carry many tags, which is a many to many relation. Add a `tags` field to the `Post` model, built with `models.ManyToManyField` and pointing at the `Tag` model.',
    words: ['Post', 'tags', 'ManyToManyField', 'Tag'], shapes: ['tags\\s*=\\s*models\\.ManyToManyField\\s*\\(']
  }),
  exercise({
    id: 'django-09-set-the-string-representation',
    solution: "from django.db import models\n\nclass Post(models.Model):\n    title = models.CharField(max_length=200)\n\n    def __str__(self):\n        return self.title", title: 'Set the string representation', chapter: C + 'Models', language: L, xp: 20,
    brief: 'The `__str__` method decides what a model looks like in the shell and the admin. Add a `__str__` method to the `Post` model that returns the `title` attribute of the post.',
    words: ['Post', '__str__', 'return', 'title'], shapes: ['def\\s+__str__\\s*\\(self\\)\\s*:']
  }),

  /* -- the ORM ------------------------------------------------------ */

  exercise({
    id: 'django-10-get-every-row',
    solution: "posts = Post.objects.all()", title: 'Get every row', chapter: C + 'ORM', language: L, xp: 15,
    brief: 'Every model has a manager called `objects`. Write the queryset expression that asks the `Post` model for all of its rows, using `Post.objects.all()` and assigning it to a variable named `posts`.',
    words: ['Post', 'objects', 'all', 'posts'], shapes: ['Post\\.objects\\.all\\(\\)']
  }),
  exercise({
    id: 'django-11-filter-rows',
    solution: "published = Post.objects.filter(is_published=True)", title: 'Filter rows', chapter: C + 'ORM', language: L, xp: 20,
    brief: '`filter` keeps only the rows that match. Write the queryset that returns the `Post` rows whose `is_published` field is `True`, using `Post.objects.filter` and assigning it to `published`.',
    words: ['Post', 'objects', 'filter', 'published'], shapes: ['Post\\.objects\\.filter\\(']
  }),
  exercise({
    id: 'django-12-get-one-row',
    solution: "post = Post.objects.get(pk=1)", title: 'Get one row', chapter: C + 'ORM', language: L, xp: 20,
    brief: '`get` returns exactly one row and raises an error when there is more than one. Write the expression that fetches the `Post` row with the primary key `pk=1`, using `Post.objects.get`.',
    words: ['Post', 'objects', 'get', 'pk'], shapes: ['Post\\.objects\\.get\\s*\\(']
  }),
  exercise({
    id: 'django-13-create-a-row',
    solution: "post = Post.objects.create(title=\"Hello Django\")", title: 'Create a row', chapter: C + 'ORM', language: L, xp: 20,
    brief: 'The manager can create a row and save it in one step. Write the expression that creates a `Post` whose `title` is `Hello Django`, using `Post.objects.create` and assigning it to `post`.',
    words: ['Post', 'objects', 'create', 'post'], shapes: ['Post\\.objects\\.create\\s*\\(']
  }),
  exercise({
    id: 'django-14-update-a-row',
    solution: "post = Post.objects.get(pk=1)\npost.title = \"Updated title\"\npost.save()", title: 'Update a row', chapter: C + 'ORM', language: L, xp: 25,
    brief: 'Changing a field and calling `save` writes the change. Write the code that fetches the `Post` row with `pk=1`, sets its `title` to `Updated title`, and calls `save` on it.',
    words: ['Post', 'title', 'save'], shapes: ['objects\\.get\\s*\\(', '\\.save\\s*\\(\\)']
  }),
  exercise({
    id: 'django-15-delete-a-row',
    solution: "post = Post.objects.get(pk=1)\npost.delete()", title: 'Delete a row', chapter: C + 'ORM', language: L, xp: 20,
    brief: 'A row goes away with the `delete` method on its instance. Write the code that fetches the `Post` row with `pk=1` and calls the `delete` method on it.',
    words: ['Post', 'delete'], shapes: ['objects\\.get\\s*\\(', '\\.delete\\s*\\(\\)']
  }),
  exercise({
    id: 'django-16-order-the-rows',
    solution: "posts = Post.objects.order_by(\"-title\")", title: 'Order the rows', chapter: C + 'ORM', language: L, xp: 20,
    brief: '`order_by` sorts the rows of a queryset. Write the queryset that returns the `Post` rows ordered by `title` in reverse, using `Post.objects.order_by` and assigning it to `posts`.',
    words: ['Post', 'objects', 'order_by', 'posts'], shapes: ['Post\\.objects\\.order_by\\(']
  }),
  exercise({
    id: 'django-17-count-the-rows',
    solution: "total = Post.objects.count()", title: 'Count the rows', chapter: C + 'ORM', language: L, xp: 20,
    brief: 'The manager counts rows without fetching them. Write the expression that counts the `Post` rows with `Post.objects.count()` and assigns the number to `total`.',
    words: ['Post', 'objects', 'count', 'total'], shapes: ['Post\\.objects\\.count\\s*\\(\\)']
  }),
  exercise({
    id: 'django-18-aggregate-a-field',
    solution: "from django.db.models import Avg\nresult = Post.objects.aggregate(Avg(\"comment_count\"))", title: 'Aggregate a field', chapter: C + 'ORM', language: L, xp: 25,
    brief: '`aggregate` rolls a column up with `Sum`, `Avg`, `Min` or `Max`. Write the expression that works out the average `comment_count` of the `Post` rows, using `Post.objects.aggregate` and `Avg` from `django.db.models`.',
    words: ['Post', 'objects', 'aggregate', 'Avg', 'django'], shapes: ['from\\s+django\\.db\\.models\\s+import\\s+.*Avg', 'aggregate\\s*\\(']
  }),
  exercise({
    id: 'django-19-look-up-a-value',
    solution: "comments = Comment.objects.filter(post__title=\"Hello Django\")", title: 'Look up a value', chapter: C + 'ORM', language: L, xp: 25,
    brief: 'A queryset can be looked up with `__`. Write the queryset that returns the `Comment` rows whose related `post` has a `title` equal to `Hello Django`, using `Comment.objects.filter` and the double underscore lookup.',
    words: ['Comment', 'objects', 'filter'], shapes: ['post__title']
  }),
  exercise({
    id: 'django-20-write-a-raw-query',
    solution: "rows = Post.objects.raw(\"SELECT * FROM blog_post\")", title: 'Write a raw query', chapter: C + 'ORM', language: L, xp: 25,
    brief: 'When the ORM cannot say it, Django can run the SQL itself. Write the call that runs the raw query `SELECT * FROM blog_post` with `Post.objects.raw` and assigns the rows to `rows`.',
    words: ['Post', 'objects', 'raw', 'rows'], shapes: ['Post\\.objects\\.raw\\s*\\(']
  }),

  /* -- the admin site ----------------------------------------------- */

  exercise({
    id: 'django-21-register-a-model',
    solution: "from django.contrib import admin\nfrom .models import Post\n\nadmin.site.register(Post)", title: 'Register a model', chapter: C + 'Admin', language: L, xp: 20,
    brief: 'A model appears in the admin site once it is registered. Write the line that registers the `Post` model with the `admin` module, calling `admin.site.register` on the `Post` class.',
    words: ['Post', 'admin', 'register', 'site'], shapes: ['admin\\.site\\.register\\s*\\(\\s*Post\\s*\\)']
  }),
  exercise({
    id: 'django-22-write-a-form',
    solution: "from django import forms\n\nclass ContactForm(forms.Form):\n    name = forms.CharField()", title: 'Write a form', chapter: C + 'Forms', language: L, xp: 20,
    brief: 'A plain Django form is a class that inherits from `forms.Form`. Write a class called `ContactForm` in `forms.py` that inherits from `forms.Form` and holds a `name` field made with `forms.CharField`.',
    words: ['ContactForm', 'forms', 'Form', 'name', 'CharField'], shapes: ['class\\s+ContactForm\\s*\\(forms\\.Form\\)', 'name\\s*=\\s*forms\\.CharField\\s*\\(']
  }),
  exercise({
    id: 'django-23-write-a-model-form',
    solution: "from django import forms\nfrom .models import Post\n\nclass PostForm(forms.ModelForm):\n    class Meta:\n        model = Post\n        fields = \"__all__\"", title: 'Write a model form', chapter: C + 'Forms', language: L, xp: 25,
    brief: 'A `ModelForm` builds the fields from a model. Write a class called `PostForm` that inherits from `forms.ModelForm`, names `Post` in its `Meta` model attribute and sets `fields` to `__all__`.',
    words: ['PostForm', 'forms', 'ModelForm', 'Meta', 'Post', 'fields'], shapes: ['class\\s+PostForm\\s*\\(forms\\.ModelForm\\)', 'class\\s+Meta\\s*:']
  }),
  exercise({
    id: 'django-24-validate-a-form',
    solution: "from django.http import HttpResponse\nfrom .forms import ContactForm\n\ndef contact(request):\n    form = ContactForm(request.POST)\n    if form.is_valid():\n        return HttpResponse(\"Received\")\n    return HttpResponse(\"Invalid contact details\", status=400)", title: 'Validate a form', chapter: C + 'Forms', language: L, xp: 25,
    brief: 'A form is only trusted once `is_valid` says so. Write a view function called `contact` that builds a `ContactForm` from the POST data of `request`, checks the `is_valid` method on it, and returns an `HttpResponse`.',
    words: ['contact', 'ContactForm', 'request', 'POST', 'is_valid', 'HttpResponse'], shapes: ['def\\s+contact\\s*\\(', 'is_valid\\s*\\(\\)']
  }),

  /* -- views -------------------------------------------------------- */

  exercise({
    id: 'django-25-write-a-function-view',
    solution: "from django.http import HttpResponse\n\ndef home(request):\n    return HttpResponse(\"Hello Django\")", title: 'Write a function view', chapter: C + 'Views', language: L, xp: 20,
    brief: 'A function view takes a request and returns a response. Write a function called `home` in `views.py` that takes a `request` and returns an `HttpResponse` with the text `Hello Django`.',
    words: ['home', 'request', 'HttpResponse', 'django'], shapes: ['def\\s+home\\s*\\(\\s*request\\s*\\)', 'HttpResponse\\s*\\(']
  }),
  exercise({
    id: 'django-26-write-a-class-based-view',
    solution: "from django.shortcuts import render\nfrom django.views import View\nfrom .models import Post\n\nclass PostListView(View):\n    template_name = \"blog/post_list.html\"\n\n    def get(self, request):\n        return render(request, self.template_name, {\"posts\": Post.objects.all()})", title: 'Write a class based view', chapter: C + 'Views', language: L, xp: 25,
    brief: 'A class based view inherits from `View` and names the template in `template_name`. Write a class called `PostListView` that inherits from `View` and sets `template_name` to `blog/post_list.html`.',
    words: ['PostListView', 'View', 'template_name', 'blog'], shapes: ['class\\s+PostListView\\s*\\(View\\)', 'template_name\\s*=']
  }),
  exercise({
    id: 'django-27-use-a-template-view',
    solution: "from django.views.generic import TemplateView\n\nclass AboutView(TemplateView):\n    template_name = \"blog/about.html\"", title: 'Use a template view', chapter: C + 'Views', language: L, xp: 25,
    brief: '`TemplateView` is the class based view for a page that only renders a template. Write a class called `AboutView` that inherits from `TemplateView` and sets `template_name` to `blog/about.html`.',
    words: ['AboutView', 'TemplateView', 'template_name', 'blog'], shapes: ['class\\s+AboutView\\s*\\(TemplateView\\)', 'template_name\\s*=']
  }),
  exercise({
    id: 'django-28-redirect-after-a-post',
    solution: "from django.shortcuts import redirect\n\ndef submit(request):\n    return redirect(\"post_list\")", title: 'Redirect after a post', chapter: C + 'Views', language: L, xp: 25,
    brief: 'After a successful form post the browser should be sent somewhere else. Write a view called `submit` that takes a `request` and returns the result of `redirect` pointing at the URL name `post_list`.',
    words: ['submit', 'request', 'redirect', 'post_list'], shapes: ['def\\s+submit\\s*\\(', 'redirect\\s*\\(']
  }),

  /* -- templates ---------------------------------------------------- */

  exercise({
    id: 'django-29-loop-over-a-list',
    solution: "{% for post in posts %}<p>{{ post.title }}</p>{% endfor %}", title: 'Loop over a list', chapter: C + 'Templates', language: L, xp: 25,
    brief: 'The `for` tag walks a list in a template. Write the template block that loops over `posts` and prints the `title` of each one, using `{% for post in posts %}` and `{% endfor %}.',
    words: ['posts', 'for', 'endfor', 'title'], shapes: ['\\{%\\s*for\\s+post\\s+in\\s+posts\\s*%\\}', '\\{%\\s*endfor\\s*%\\}']
  }),
  exercise({
    id: 'django-30-inherit-a-base-template',
    solution: "{% extends \"base.html\" %}\n{% block content %}<h1>Posts</h1>{% endblock %}", title: 'Inherit a base template', chapter: C + 'Templates', language: L, xp: 25,
    brief: 'A child template extends a base one and fills its blocks. Write the template line that extends `base.html` and opens a `content` block, using the `{% extends %}` tag and the `{% block content %}` tag.',
    words: ['base', 'block', 'content', 'extends'], shapes: ['\\{%\\s*extends\\s+[\'"]base\\.html[\'"]\\s*%\\}', '\\{%\\s*block\\s+content\\s*%\\}']
  }),

  /* -- URL configuration --------------------------------------------- */

  exercise({
    id: 'django-31-map-a-url',
    solution: "from django.urls import path\nfrom blog.views import post_list\n\nurlpatterns = [path(\"posts/\", post_list, name=\"post_list\")]", title: 'Map a URL', chapter: C + 'URLs', language: L, xp: 20,
    brief: 'A URL pattern is built with `path` in `urls.py`. Write the `urlpatterns` list that maps the path `posts/` to the view named `post_list`, importing `path` from `django.urls` and the view from the `blog` module.',
    words: ['urlpatterns', 'path', 'posts', 'post_list', 'django'], shapes: ['from\\s+django\\.urls\\s+import\\s+path', 'path\\s*\\(\\s*[\'"]posts/[\'"]']
  }),

  /* -- middleware and static files ----------------------------------- */

  exercise({
    id: 'django-32-add-middleware',
    solution: "MIDDLEWARE = [\"django.middleware.security.SecurityMiddleware\"]", title: 'Add middleware', chapter: C + 'Middleware', language: L, xp: 25,
    brief: 'Middleware wraps every request and response. Write the `MIDDLEWARE` list in `settings.py` with the `django.middleware.security.SecurityMiddleware` entry as the first item.',
    words: ['MIDDLEWARE', 'django'], shapes: ['MIDDLEWARE\\s*=\\s*\\[', 'django\\.middleware\\.security\\.SecurityMiddleware']
  }),
  exercise({
    id: 'django-33-write-a-test',
    solution: "from django.test import TestCase\nfrom .models import Post\n\nclass PostModelTests(TestCase):\n    def test_saved_title(self):\n        post = Post(title=\"First\")\n        post.save()\n        self.assertEqual(Post.objects.get(pk=post.pk).title, \"First\")", title: 'Write a test', chapter: C + 'Testing', language: L, xp: 25,
    brief: 'A `TestCase` checks that the code keeps working. Write a class called `PostModelTests` that inherits from `django.test.TestCase`, with a `test` method that creates a `Post` and saves it.',
    words: ['PostModelTests', 'TestCase', 'django', 'test', 'Post', 'save'], shapes: ['class\\s+PostModelTests\\s*\\(TestCase\\)', 'def\\s+test\\w*\\s*\\(']
  }),
  exercise({
    id: 'django-34-write-a-serializer',
    solution: "from rest_framework import serializers\nfrom .models import Post\n\nclass PostSerializer(serializers.ModelSerializer):\n    class Meta:\n        model = Post\n        fields = \"__all__\"", title: 'Write a serializer', chapter: C + 'REST framework', language: L, xp: 25,
    brief: 'A serializer turns a model into JSON. Write a class called `PostSerializer` that inherits from `serializers.ModelSerializer`, names `Post` in its `Meta` model attribute and sets `fields` to `__all__`.',
    words: ['PostSerializer', 'serializers', 'ModelSerializer', 'Meta', 'Post', 'fields'], shapes: ['class\\s+PostSerializer\\s*\\(serializers\\.ModelSerializer\\)', 'class\\s+Meta\\s*:']
  }),
  exercise({
    id: 'django-35-write-an-api-view',
    solution: "from rest_framework import generics\nfrom .models import Post\nfrom .serializers import PostSerializer\n\nclass PostListView(generics.ListAPIView):\n    queryset = Post.objects.all()\n    serializer_class = PostSerializer", title: 'Write an API view', chapter: C + 'REST framework', language: L, xp: 25,
    brief: 'A `ListAPIView` returns a list of objects as JSON. Write a class called `PostListView` that inherits from `generics.ListAPIView` and points at the `PostSerializer` in its `serializer_class` attribute.',
    words: ['PostListView', 'generics', 'ListAPIView', 'serializer_class', 'PostSerializer'], shapes: ['class\\s+PostListView\\s*\\(generics\\.ListAPIView\\)', 'serializer_class\\s*=']
  }),
  exercise({
    id: 'django-36-route-the-api',
    solution: "from rest_framework.routers import DefaultRouter\nfrom .views import PostViewSet\n\nrouter = DefaultRouter()\nrouter.register(\"posts\", PostViewSet)\nurlpatterns = router.urls", title: 'Route the API', chapter: C + 'REST framework', language: L, xp: 25,
    brief: 'The API gets its own router in `urls.py`. Write the `urlpatterns` list that builds a router with `DefaultRouter` from `rest_framework` and registers the `Post` viewset under the prefix `posts`.',
    words: ['urlpatterns', 'router', 'DefaultRouter', 'rest_framework', 'register', 'posts'], shapes: ['from\\s+rest_framework\\.routers\\s+import\\s+DefaultRouter', 'router\\.register\\s*\\(']
  })
];

await writeTrack('django', exercises);
