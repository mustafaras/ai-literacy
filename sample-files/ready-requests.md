# Eighteen ready jobs

Change the file names and limits to suit your own work. Try on a copy first; check your organisation’s rules before entering personal data.

## Desktop app

### 1. A messy folder

```text
Name the files by subject. Show a table first; after approval copy them, do not delete the originals.
```

**Check:** same number of files before and after?

### 2. Meeting preparation

```text
Read five reports. One page: agenda, open decisions, missing information; document and page number on every line.
```

**Check:** open three page numbers and look

### 3. Twelve months, one table

```text
Merge the monthly files. Do not skip one whose column name differs; list it.
```

**Check:** do the row counts add up?

### 4. Slides from a report

```text
Draft eight slides from this report. Add nothing that is not in it.
```

**Check:** ask where each number is in the report

### 5. Two specifications

```text
Compare article by article. Mark the changed word, do not comment.
```

**Check:** read five articles yourself

### 6. Morning summary

```text
Every weekday count new requests. Put the date at the top.
```

**Check:** compare by hand for the first week

## IDE (VS Code)

### 1. Old macro

```text
What does @total.bas do? Explain line by line, do not change the file.
```

**Check:** is the diff empty?

### 2. Hunting faulty records

```text
In @requests.csv look for blank amounts, duplicate IDs and bad dates. Do not fix; list with line numbers.
```

**Check:** open two of the lines and look

### 3. Simplifying a guideline

```text
Simplify the language of @guideline.md. Leave deadlines, duties and article numbers alone.
```

**Check:** read every deadline in the diff

### 4. Notice page

```text
Make @notice.html readable on a phone. Do not change the text.
```

**Check:** open the page on a phone

### 5. Tests for a script

```text
Write three tests for report.py: blank amount, duplicate record, no open requests.
```

**Check:** break the script on purpose; is it caught?

### 6. Release note

```text
Write half a page on the latest changes: what changed, whom does it affect?
```

**Check:** compare with the diff

## Command line (PowerShell)

### 1. Group the errors

```text
Get-Content server.log -Tail 500 | claude -p 'Group the errors and count them'
```

**Check:** do the groups add up?

### 2. Folder check

```text
codex exec 'Is a monthly report missing in this folder? List'
```

**Check:** read-only by default

### 3. For a program to read

```text
claude -p 'Number of open requests' --output-format json
```

**Check:** the cost is in the output too

### 4. Yesterday’s work

```text
claude --resume
```

**Check:** first ask “where were we?”

### 5. Every half hour

```text
/loop 30m any new files in the inbox folder?
```

**Check:** stops when the session closes

### 6. Set a cap

```text
claude -p 'Check the report' --max-turns 5 --max-budget-usd 1
```

**Check:** the cap works on estimated cost
