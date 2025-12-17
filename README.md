# Recoil: Atoms & Selectors Explained (with Example)

This README explains **what atoms and selectors are in Recoil**, why they exist, and **how to use them correctly** using the example code in this project.

---

## 📌 What is Recoil?

Recoil is a **state management library for React**.
It helps you:

* Share state between components
* Avoid prop drilling
* Compute derived state easily

Recoil is built around **two core concepts**:

* **Atoms** → source of truth (state)
* **Selectors** → derived/computed state

---

## 🧱 1. Atoms (The Building Blocks)

### 👉 What is an Atom?

An **atom** represents a **single piece of global state**.

Think of it like:

* A variable that any component can read or update
* A mini-store for one value

---

### 🧠 Atom Rules

* Each atom must have a **unique `key`**
* Each atom has a **default value**
* Any component using the atom will **re-render** when it changes

---

### ✅ Example: Defining Atoms

```ts
import { atom } from 'recoil';

export const networkAtom = atom({
  key: "networkAtom",
  default: 88,
});

export const jobsAtom = atom({
  key: "jobsAtom",
  default: 0,
});

export const notificationsAtom = atom({
  key: "notificationsAtom",
  default: 13,
});

export const messagingAtom = atom({
  key: "messagingAtom",
  default: 30,
});
```

Each atom here represents **one independent piece of state**.

---

### 📖 Reading Atom State

Use `useRecoilValue()` to **read** an atom:

```tsx
const networkCount = useRecoilValue(networkAtom);
```

This component will re-render whenever `networkAtom` changes.

---

### ✍️ Updating Atom State

Use `useSetRecoilState()` to **update** an atom:

```tsx
const setValue = useSetRecoilState(messagingAtom);

setValue(c => c + 1);
```

This updates the atom globally.
All components using `messagingAtom` will update automatically.

---

## 🧮 2. Selectors (Derived / Computed State)

### 👉 What is a Selector?

A **selector** is a **computed value** derived from one or more atoms.

Think of it like:

* `useMemo` for global state
* A formula based on atoms

Selectors are:

* Read-only by default
* Automatically recalculated when dependencies change

---

### ✅ Example: Total Notifications Selector

```ts
import { selector } from 'recoil';
import {
  networkAtom,
  jobsAtom,
  messagingAtom,
  notificationsAtom,
} from './atoms';

export const totalNotificationSelector = selector({
  key: "totalNotificationSelector",
  get: ({ get }) => {
    const networkCount = get(networkAtom);
    const jobCount = get(jobsAtom);
    const messagingCount = get(messagingAtom);
    const notificationsCount = get(notificationsAtom);

    return (
      networkCount +
      jobCount +
      messagingCount +
      notificationsCount
    );
  },
});
```

This selector **automatically recalculates** when *any* atom changes.

---

### 📖 Using a Selector in Components

```tsx
const totalCount = useRecoilValue(totalNotificationSelector);
```

No manual calculation. No prop passing. Always in sync.

---

## 🌳 3. RecoilRoot (Required Wrapper)

All Recoil state must live inside `RecoilRoot`:

```tsx
import { RecoilRoot } from 'recoil';

function App() {
  return (
    <RecoilRoot>
      <MainApp />
    </RecoilRoot>
  );
}
```

Without this, atoms and selectors will not work.

---

## 🔁 How Everything Connects

```
Atoms (source state)
   ↓
Selectors (derived state)
   ↓
Components re-render automatically
```

Example flow:

1. Click button → `messagingAtom` updates
2. `totalNotificationSelector` recalculates
3. UI updates everywhere automatically

---

## 🧠 Mental Model (Very Important)

| Concept    | Think of it as    |
| ---------- | ----------------- |
| Atom       | Global `useState` |
| Selector   | Global `useMemo`  |
| RecoilRoot | Context provider  |

---

## ⚠️ Best Practices

* Keep atoms **small and focused**
* Use selectors for **derived logic** (totals, filters, calculations)
* Never duplicate derived state in atoms
* Keep atom keys unique across the app

---

## 🚀 When to Use Recoil

Good for:

* Medium-size React apps
* Dashboard counts
* Notification systems
* Shared UI state

Avoid for:

* Large enterprise apps (consider Zustand / Redux)
* React 19 (Recoil not yet compatible)

---

## ✅ Summary

* **Atoms** = single source of truth
* **Selectors** = derived/computed state
* **RecoilRoot** = required wrapper
* Automatic updates, zero prop drilling

This example demonstrates **clean, predictable global state management** using Recoil.

---

Happy state managing 🚀
