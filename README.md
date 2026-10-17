# Junior full stack assessment Set A

Hi, this is the starter for your coding tasks. Some parts are deliberately unfinished; the coding paper explains what to complete. Please submit what you finish and tell me about anything you couldn’t complete. — Jov

HR will send this project after collecting your written answers. Please wait for the coding timer before editing the tasks.

Prepare your computer before exam day with the separate setup kit. When HR releases this starter, stop the setup preview. Extract the starter and copy everything INSIDE its inner Set_A_Starter folder into your prepared Setup_Only folder. Replace duplicate files and keep node_modules. Do not copy the enclosing starter folder itself.

In that prepared folder, run:

```sh
npm run typecheck
npm run build
npm run preflight
```

Tell HR when these pass. Do not edit task code until HR starts the coding timer. The handover check is outside assessed time. If a check fails, send HR the command and error; HR will pass the error to me so we can help. If a fresh installation is needed, npm ci installs the exact locked dependencies. Do not use assessed time for setup repair.

This starter uses the same dependencies as the setup kit. A temporary local MongoDB 7.0.24 database is used; no database account or production credentials are needed. Restarting the API resets its example records.

During coding:

```sh
npm run dev:web
```

Open http://127.0.0.1:5173. Use the preview menu for loading, error, and empty states.
In another terminal, `npm run dev:api` serves the API at http://127.0.0.1:3001/api/tasks and seeds fresh example data. Stop it with Ctrl+C. Each restart resets the temporary database.
API requests use `Authorization: Bearer exam-a` for organization A, `exam-b` for B, and `exam-denied` for a viewer without permission. These fixed mock sessions are for the isolated exercise only.

Run `npm test` to execute tests. Two tests start as TODO; replace both with executable tests. A green run with TODOs does not mean the assignment is complete. The API initially returns 501; that is expected until the handler is implemented.

## Files to complete

- `src/frontend/filterItems.ts`: type contract and filter function.
- `src/frontend/TaskList.tsx`: the React component.
- `src/backend/model.ts`: Task schema.
- `src/backend/handler.ts`: read endpoint.
- `tests/filter.test.ts` and `tests/api.test.ts`: required tests.

The type definitions are supplied to save setup time,. Credit for TypeScript depends on using and explaining them correctly, not merely retaining starter text. Do not change access.ts, app.ts, helpers.ts or package configuration to bypass a requirement. If a supplied helper fails, let HR know before spending your coding time on it.
The frontend uses supplied props; wiring the API into the frontend is outside scope. The read route is already mounted.

## Submission

Submit the completed project without node_modules, dist, setup, or setup-output, your written answers, and a short note listing tests run and incomplete work. Work only in your assigned set.
The 90 minutes are 20 minutes knowledge, 60 minutes coding, and 10 minutes written explanations. See the supplied candidate paper for full requirements and tool rules.
