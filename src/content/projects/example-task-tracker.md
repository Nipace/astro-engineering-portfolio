---
title: Local Task Tracker
draft: false
description: "An illustrative task board for keeping a short work queue available offline."
technologies: [TypeScript, IndexedDB]
status: Example prototype
---

## Engineering approach

Give each task a stable ID so that editing its title never changes its position in the queue.
Save the task and its position in a single IndexedDB transaction.

## Testing recovery

Move a task, close the tab, then reopen the board offline. Check that the task appears once and retains its new position.
