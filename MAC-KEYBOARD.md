# Mac copy and paste in the VS Code editor

## Check the editor without copying JSON

If highlighting spans a rectangle instead of following the text, uncheck **Selection → Column Selection Mode**. This changes selection behavior only.

Try **Edit → Copy** and **Edit → Paste** in an editable file. If the menu works but the shortcuts fail, press F1 and run **Developer: Toggle Keyboard Shortcuts Troubleshooting**. Return to the editor, try ⌘C and ⌘V, and check the Output panel for the commands VS Code ran. Run the same troubleshooting command again to stop logging.

## Optional shortcut overrides

1. Press F1 or ⌘ Shift P to open the Command Palette.
2. Choose **Preferences: Open Keyboard Shortcuts (JSON)**. This opens your user `keybindings.json` file.
3. If the file is empty or contains only `[]`, use the full block below. If you already have shortcuts, insert just the two objects before the closing `]`, with a comma after the previous entry.
4. Save with ⌘S. Select some text in a code editor, press ⌘C, then press ⌘V in an editable file.

```json
[
]
```

The `when` conditions keep these shortcuts scoped to the code editor so they leave the terminal and other input fields alone.
