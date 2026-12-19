"""Compatibility WSGI entrypoint forwarding to `config.wsgi.application`."""

from config.wsgi import application

__all__ = ['application']
