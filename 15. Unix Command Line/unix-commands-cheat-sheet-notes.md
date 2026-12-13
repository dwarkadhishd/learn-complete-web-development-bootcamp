# Unix Commands Cheat Sheet & Notes

A comprehensive reference guide for essential Unix/Linux commands, complete with practical examples.

---

## 1. Navigation & Directory Operations

### `pwd` — Print Working Directory

Displays the full path of your current directory.

```bash
$ pwd
/d/Learning/Full-Stack Web Development/learn-complete-web-development-bootcamp
```

### `ls` — List Directory Contents

Lists files and folders in the current or specified directory.

```bash
$ ls                  # Basic list
$ ls -l               # Long format (permissions, owner, size, date)
$ ls -a               # Include hidden files (starting with '.')
$ ls -lh /var/log     # Human-readable file sizes (KB, MB, GB) in /var/log
```

### `cd` — Change Directory

Navigates between directories.

```bash
$ cd /usr/local/bin   # Go to an absolute path
$ cd documents        # Go to a relative subdirectory
$ cd ..               # Move up one directory level
$ cd ~                # Go to your home directory (or just type 'cd')
$ cd -                # Switch back to the previous directory
```

### `mkdir` — Make Directory

Creates new directories.

```bash
$ mkdir reports               # Create a single directory
$ mkdir -p app/src/components # Create nested directories if they don't exist
```

### `rmdir` — Remove Empty Directory

Deletes a directory **only if it is empty**.

```bash
$ rmdir old_folder
```

---

## 2. File Operations

### `touch` — Create File / Update Timestamp

Creates an empty file or updates the access/modification time of an existing one.

```bash
$ touch index.html            # Create an empty file
$ touch file1.txt file2.txt   # Create multiple files at once
```

### `cp` — Copy Files and Directories

Copies files or folders from a source to a destination.

```bash
$ cp notes.txt backup.txt     # Copy a file
$ cp notes.txt ~/Documents/   # Copy a file into another directory
$ cp -r src/ src_backup/      # Recursively copy an entire directory
```

### `mv` — Move or Rename

Moves files/directories or renames them in place.

```bash
$ mv draft.txt final.txt      # Rename a file
$ mv report.pdf ~/Archive/    # Move a file to a different directory
```

### `rm` — Remove Files and Directories

Permanently deletes files or directories (bypasses the trash bin).

```bash
$ rm temp.txt                 # Delete a single file
$ rm -f locked_file.log       # Force delete without confirmation prompts
$ rm -r old_project/          # Recursively delete a directory and its contents
$ rm -rf build/               # Force delete a directory recursively (use with caution!)
```

### `ln` — Create Links

Creates hard or symbolic (soft) shortcuts to files/directories.

```bash
$ ln -s /var/www/html/app ~/app_link   # Create a symbolic link
```

---

## 3. Viewing & Searching File Content

### `cat` — Concatenate & Print

Outputs the entire content of a file to the terminal.

```bash
$ cat config.json             # View file contents
$ cat part1.txt part2.txt > full.txt   # Combine two files into one
```

### `head` & `tail` — View Start or End of Files

Inspect the top or bottom lines of a file.

```bash
$ head -n 5 data.csv          # Show the first 5 lines (default is 10)
$ tail -n 20 app.log           # Show the last 20 lines
$ tail -f app.log             # Follow live log updates in real time (Ctrl+C to stop)
```

### `find` — Search for Files

Locates files and directories based on criteria like name, type, or size.

```bash
$ find . -name "*.py"                   # Find all Python files in current directory
$ find /var/log -type f -size +50M      # Find files larger than 50MB
$ find . -name "*.tmp" -delete          # Find and delete all .tmp files
```

### `wc` — Word, Line, and Byte Count

Counts lines, words, and characters in a file.

```bash
$ wc -l access.log            # Count total number of lines
$ wc -w essay.txt             # Count total number of words
```

---
