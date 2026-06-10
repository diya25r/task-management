# Caching Strategy Documentation

## Endpoint Selected

GET /api/tasks

### Why This Endpoint Was Chosen

This endpoint is called frequently and often returns the same data repeatedly within short time periods. Caching reduces unnecessary database queries and improves response time.

---

## Implementation

An in-memory cache object is used:

```js
let taskCache = {
  data: null,
  timestamp: null
};
```

### Cache Retrieval

When a request is received:

1. Check if cached data exists.
2. Check if cache age is less than 60 seconds.
3. Return cached data if valid.
4. Otherwise fetch from MongoDB and update cache.

---

## Cache Invalidation

The cache is cleared whenever task data changes.

### Create Task

```js
taskCache.data = null;
taskCache.timestamp = null;
```

### Update Task

```js
taskCache.data = null;
taskCache.timestamp = null;
```

### Delete Task

```js
taskCache.data = null;
taskCache.timestamp = null;
```

This ensures users always receive updated information.

---

## Benefits

* Reduced database load
* Faster response times
* Better user experience

---

## Limitations of In-Memory Caching

1. Cache is lost when server restarts.
2. Cache is not shared between multiple servers.
3. Not suitable for very large applications.
4. Data exists only in application memory.

For larger production systems, Redis or Memcached would be more appropriate.
