---
title: Documentation Link Inspector
draft: false
description: "A fictional command-line tool for finding broken links before a documentation release."
technologies: [Node.js, TypeScript, Markdown]
status: Design example
approach: "Index each page and its headings in one pass. Resolve relative links in a second pass so a link can point to a page scanned later. Group failures by file and report the source line for each repair."
---
