# Generate openapi document

```
pnpm openapi:generate

```

# Check backward compability
```
specmatic backward-compatibility-check --repo-dir=. --base-branch=origin/main --target-path=contracts/openapi.json
``` 