# Command

`node -e 'const fs=require("fs"); const s=fs.readFileSync("frontend/src/pages/Login/Login.scss","utf8"); const m=s.match(/\.login-welcome\s*\{([^}]*)\}/); if(!m) throw new Error(".login-welcome rule missing"); if(!/font-size:\s*14px\s*;/.test(m[1])) throw new Error(`expected .login-welcome font-size: 14px; got:${m[1].trim()}`)'`

# Result

Failing output, first 30 lines:

```text
Error: expected .login-welcome font-size: 14px; got:width: 100%;
  text-align: center;
  font-size: clamp(1.5rem, 5vw, 2rem);
  line-height: 1.2;
  overflow-wrap: break-word
```

Exit code: 1.

# Cause hypothesis

The `.login-welcome` rule in `frontend/src/pages/Login/Login.scss:15-21` uses a responsive clamp, so the rendered size is not fixed at 14px. This is a hypothesis based on the source and requires browser verification for the final rendered value.

# Check location

This focused reproduction was run from the command line without modifying production code or committing a permanent test. A permanent font-size assertion should be added to `frontend/tests/login-welcome.test.mjs`.
