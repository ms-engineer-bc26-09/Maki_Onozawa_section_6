import json
import os
from functools import wraps
from typing import Any, Callable, TypeVar

import redis
from redis.exceptions import RedisError

CACHE_TTL_SECONDS = max(1, int(os.getenv("REDIS_CACHE_TTL_SECONDS", "60")))
REDIS_URL = os.getenv("REDIS_URL", "redis://127.0.0.1:6379/0")

_client = redis.from_url(
    REDIS_URL,
    decode_responses=True,
    socket_connect_timeout=0.5,
    socket_timeout=0.5,
    health_check_interval=30,
)

T = TypeVar("T")


def get_cached_json(key: str) -> Any | None:
    try:
        value = _client.get(key)
        return json.loads(value) if value is not None else None
    except (RedisError, json.JSONDecodeError):
        return None


def set_cached_json(key: str, value: Any) -> None:
    try:
        _client.set(key, json.dumps(value, ensure_ascii=False), ex=CACHE_TTL_SECONDS)
    except (RedisError, TypeError, ValueError):
        # Cache failures must not prevent the API from serving database results.
        pass


def invalidate_cache(*keys: str) -> None:
    if not keys:
        return
    try:
        _client.delete(*keys)
    except RedisError:
        pass


def cache_json(key: str) -> Callable[[Callable[..., T]], Callable[..., T]]:
    def decorate(function: Callable[..., T]) -> Callable[..., T]:
        @wraps(function)
        def wrapped(*args: Any, **kwargs: Any) -> T:
            cached = get_cached_json(key)
            if cached is not None:
                return cached
            result = function(*args, **kwargs)
            set_cached_json(key, result)
            return result

        return wrapped

    return decorate
