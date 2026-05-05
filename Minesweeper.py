"""
Extended Minesweeper
Features:
- Difficulty presets + custom
- Timer and flag counter
- Reset/face button
- Left-click reveal, right-click flag, middle-click chord
- Iterative flood-fill (no recursion limits)
- High scores saved to JSON
- Themes (light/dark)
- Keyboard shortcuts
"""

import tkinter as tk
from tkinter import ttk, simpledialog, messagebox, filedialog
import random
import time
import json
import os
from functools import partial

# ---------------------------
# Configuration & Constants
# ---------------------------
DEFAULT_SCORES_FILE = "minesweeper_scores.json"
THEMES = {
    "light": {
        "bg": "#e0e0e0",
        "cell_bg": "#d6d6d6",
        "revealed_bg": "#f5f5f5",
        "text": "#000000",
        "mine": "#ff3b3b"
    },
    "dark": {
        "bg": "#2f2f2f",
        "cell_bg": "#3a3a3a",
        "revealed_bg": "#454545",
        "text": "#ffffff",
        "mine": "#ff6b6b"
    }
}

DIFFICULTIES = {
    "Easy": (9, 9, 10),
    "Medium": (16, 16, 40),
    "Hard": (16, 30, 99),
    "Expert": (24, 30, 180)
}

# ---------------------------
# Utilities
# ---------------------------

def load_scores(path=DEFAULT_SCORES_FILE):
    if os.path.exists(path):
        try:
            with open(path, "r") as f:
                return json.load(f)
        except Exception:
            return {}
    return {}

def save_scores(scores, path=DEFAULT_SCORES_FILE):
    try:
        with open(path, "w") as f:
            json.dump(scores, f, indent=2)
    except Exception as e:
        print("Could not save scores:", e)

def format_time(seconds):
    m = int(seconds // 60)
    s = int(seconds % 60)
    return f"{m:02d}:{s:02d}"

# ---------------------------
# Cell Data Model
# ---------------------------

class Cell:
    def _init_(self):
        self.is_mine = False
        self.is_revealed = False
        self.is_flagged = False
        self.neighbor_mines = 0

# ---------------------------
# Minesweeper Game Logic
# ---------------------------

class MinesweeperGame:
    def _init_(self, rows, cols, mines, first_click_safe=True):
        self.rows = rows
        self.cols = cols
        self.mines_total = mines
        self.first_click_safe = first_click_safe

        # grid is dict keyed by (r,c) to Cell
        self.grid = {(r, c): Cell() for r in range(rows) for c in range(cols)}
        self.mines_placed = False
        self.revealed_count = 0
        self.flag_count = 0
        self.start_time = None
        self.end_time = None
        self.is_over = False
        self.won = False

    def place_mines(self, safe_pos=None):
        """Place mines randomly; ensure safe_pos and its neighbors are safe if first_click_safe"""
        all_positions = [(r, c) for r in range(self.rows) for c in range(self.cols)]
        if self.first_click_safe and safe_pos:
            # Remove safe_pos and neighbors from list
            safe_zone = set(self.get_neighbors(*safe_pos) + [safe_pos])
            available = [p for p in all_positions if p not in safe_zone]
        else:
            available = all_positions

        mines = random.sample(available, k=self.mines_total)
        for m in mines:
            self.grid[m].is_mine = True

        self.calculate_neighbors()
        self.mines_placed = True

    def calculate_neighbors(self):
        for r in range(self.rows):
            for c in range(self.cols):
                cell = self.grid[(r, c)]
                if cell.is_mine:
                    cell.neighbor_mines = -1
                    continue
                neighbors = self.get_neighbors(r, c)
                cell.neighbor_mines = sum(1 for n in neighbors if self.grid[n].is_mine)

    def get_neighbors(self, r, c):
        neighbors = []
        for dr in (-1, 0, 1):
            for dc in (-1, 0, 1):
                if dr == 0 and dc == 0:
                    continue
                nr, nc = r + dr, c + dc
                if 0 <= nr < self.rows and 0 <= nc < self.cols:
                    neighbors.append((nr, nc))
        return neighbors

    def reveal(self, pos):
        """Reveal a cell. Returns tuple (result, affected_positions)
           result: 'ok', 'mine', 'already', 'win'
           affected_positions: list of positions that became revealed
        """
        if self.is_over:
            return "already", []

        if not self.mines_placed:
            self.place_mines(safe_pos=pos)
            self.start_time = time.time()

        cell = self.grid[pos]
        if cell.is_revealed or cell.is_flagged:
            return "already", []

        # If mine -> game over
        if cell.is_mine:
            cell.is_revealed = True
            self.is_over = True
            self.end_time = time.time()
            self.won = False
            return "mine", [pos]

        # Flood fill iterative
        to_reveal = []
        stack = [pos]
        while stack:
            cur = stack.pop()
            cur_cell = self.grid[cur]
            if cur_cell.is_revealed or cur_cell.is_flagged:
                continue
            cur_cell.is_revealed = True
            to_reveal.append(cur)
            self.revealed_count += 1
            if cur_cell.neighbor_mines == 0:
                # add neighbors
                for n in self.get_neighbors(*cur):
                    ncell = self.grid[n]
                    if not ncell.is_revealed and not ncell.is_flagged and not ncell.is_mine:
                        stack.append(n)

        # Check win
        if self.check_win():
            self.is_over = True
            self.end_time = time.time()
            self.won = True
            return "win", to_reveal

        return "ok", to_reveal

    def toggle_flag(self, pos):
        if self.is_over:
            return False
        cell = self.grid[pos]
        if cell.is_revealed:
            return False
        cell.is_flagged = not cell.is_flagged
        self.flag_count += 1 if cell.is_flagged else -1
        return True

    def chord(self, pos):
        """If the cell is revealed and neighbor flags == number, reveal area's unrevealed neighbors"""
        if self.is_over:
            return [], "already"
        cell = self.grid[pos]
        if not cell.is_revealed or cell.neighbor_mines <= 0:
            return [], "invalid"

        neighbors = self.get_neighbors(*pos)
        flags = sum(1 for n in neighbors if self.grid[n].is_flagged)
        if flags != cell.neighbor_mines:
            return [], "mismatch"

        revealed_positions = []
        for n in neighbors:
            ncell = self.grid[n]
            if not ncell.is_flagged and not ncell.is_revealed:
                if ncell.is_mine:
                    # exploded
                    ncell.is_revealed = True
                    self.is_over = True
                    self.end_time = time.time()
                    self.won = False
                    revealed_positions.append(n)
                    return revealed_positions, "mine"
                else:
                    # reveal area from n
                    res, affected = self.reveal(n)
                    revealed_positions.extend(affected)
                    if res == "win":
                        return revealed_positions, "win"
        return revealed_positions, "ok"

    def check_win(self):
        total_safe = self.rows * self.cols - self.mines_total
        # Count of revealed safe cells equals total_safe
        revealed_safe = sum(1 for cell in self.grid.values() if cell.is_revealed and not cell.is_mine)
        return revealed_safe == total_safe

    def elapsed_time(self):
        if self.start_time is None:
            return 0.0
        if self.end_time is not None:
            return self.end_time - self.start_time
        return time.time() - self.start_time

# ---------------------------
# GUI Layer
# ---------------------------

class MinesweeperUI(tk.Tk):
    def _init_(self):
        super()._init_()
        self.title("Minesweeper Extended")
        self.protocol("WM_DELETE_WINDOW", self.on_close)

        # State
        self.theme_name = "light"
        self.scores = load_scores()
        self.current_game = None
        self.buttons = {}  # map pos -> button widget
        self.face_button = None
        self.mines_label = None
        self.timer_label = None
        self.timer_job = None
        self.cell_size = 28  # pixel

        # Build UI
        self._build_menu()
        self._build_top_frame()
        self._build_board_frame()
        self._apply_theme()

        # Start with Medium
        self.start_new_game(*DIFFICULTIES["Medium"])

    # --- Building UI elements

    def _build_menu(self):
        menubar = tk.Menu(self)
        # Game menu
        game_menu = tk.Menu(menubar, tearoff=0)
        game_menu.add_command(label="New - Easy", command=lambda: self.start_new_game(*DIFFICULTIES["Easy"]))
        game_menu.add_command(label="New - Medium", command=lambda: self.start_new_game(*DIFFICULTIES["Medium"]))
        game_menu.add_command(label="New - Hard", command=lambda: self.start_new_game(*DIFFICULTIES["Hard"]))
        game_menu.add_command(label="New - Expert", command=lambda: self.start_new_game(*DIFFICULTIES["Expert"]))
        game_menu.add_separator()
        game_menu.add_command(label="Custom...", command=self.custom_dialog)
        game_menu.add_separator()
        game_menu.add_command(label="High Scores...", command=self.show_high_scores)
        game_menu.add_command(label="Save Screenshot...", command=self.save_screenshot)
        game_menu.add_separator()
        game_menu.add_command(label="Exit", command=self.on_close)
        menubar.add_cascade(label="Game", menu=game_menu)

        # Options
        opt_menu = tk.Menu(menubar, tearoff=0)
        theme_menu = tk.Menu(opt_menu, tearoff=0)
        theme_menu.add_radiobutton(label="Light", command=lambda: self.set_theme("light"))
        theme_menu.add_radiobutton(label="Dark", command=lambda: self.set_theme("dark"))
        opt_menu.add_cascade(label="Theme", menu=theme_menu)
        menubar.add_cascade(label="Options", menu=opt_menu)

        # Help
        help_menu = tk.Menu(menubar, tearoff=0)
        help_menu.add_command(label="How to play", command=self.how_to_play)
        help_menu.add_command(label="About", command=self.show_about)
        menubar.add_cascade(label="Help", menu=help_menu)

        self.config(menu=menubar)

    def _build_top_frame(self):
        top = ttk.Frame(self)
        top.pack(side=tk.TOP, fill=tk.X, padx=6, pady=6)

        self.mines_label = ttk.Label(top, text="Mines: 0", width=12, anchor="center", font=("Arial", 12, "bold"))
        self.mines_label.pack(side=tk.LEFT, padx=6)

        self.face_button = tk.Button(top, text="😀", width=4, command=self.reset_face, font=("Arial", 12, "bold"))
        self.face_button.pack(side=tk.LEFT)

        self.timer_label = ttk.Label(top, text="Time: 00:00", width=12, anchor="center", font=("Arial", 12, "bold"))
        self.timer_label.pack(side=tk.LEFT, padx=6)

    def _build_board_frame(self):
        self.board_container = ttk.Frame(self)
        self.board_container.pack(side=tk.TOP, padx=6, pady=6)

    # --- Theme handling

    def set_theme(self, name):
        if name not in THEMES:
            return
        self.theme_name = name
        self._apply_theme()

    def _apply_theme(self):
        theme = THEMES[self.theme_name]
        self.configure(bg=theme["bg"])
        style = ttk.Style(self)
        # Use default themes but tweak
        style.configure("TFrame", background=theme["bg"])
        style.configure("TLabel", background=theme["bg"], foreground=theme["text"])
        style.configure("TButton", background=theme["cell_bg"])

    # --- Game control functions

    def start_new_game(self, rows, cols, mines):
        # Stop timers and clear existing board
        if self.timer_job:
            self.after_cancel(self.timer_job)
            self.timer_job = None
        for child in self.board_container.winfo_children():
            child.destroy()
        self.buttons.clear()

        # Create new game model
        self.current_game = MinesweeperGame(rows, cols, mines)
        self._create_board_ui(rows, cols)
        self.update_status_labels()
        self.face_button.config(text="😀")
        self.center_window()
        self.start_timer_update()  # will show 00:00 until first click

    def reset_face(self):
        if not self.current_game:
            return
        rows, cols = self.current_game.rows, self.current_game.cols
        mines = self.current_game.mines_total
        self.start_new_game(rows, cols, mines)

    def custom_dialog(self):
        # Ask user for rows, cols, mines
        d = CustomDialog(self, title="Custom Game")
        if d.result:
            rows, cols, mines = d.result
            if rows * cols <= mines:
                messagebox.showerror("Invalid", "Mines must be fewer than total cells.")
                return
            self.start_new_game(rows, cols, mines)

    def show_high_scores(self):
        HighScoresDialog(self, self.scores)

    def save_screenshot(self):
        # Save basic textual snapshot of board to .txt
        if not self.current_game:
            messagebox.showinfo("Info", "No game in progress.")
            return
        filename = filedialog.asksaveasfilename(defaultextension=".txt", filetypes=[("Text file", ".txt")])
        if not filename:
            return
        try:
            with open(filename, "w") as f:
                for r in range(self.current_game.rows):
                    row_s = ""
                    for c in range(self.current_game.cols):
                        cell = self.current_game.grid[(r, c)]
                        if cell.is_mine:
                            row_s += "*"
                        elif cell.is_revealed:
                            row_s += str(cell.neighbor_mines) if cell.neighbor_mines > 0 else "."
                        else:
                            row_s += "#"
                    f.write(row_s + "\n")
            messagebox.showinfo("Saved", f"Screenshot saved to {filename}")
        except Exception as e:
            messagebox.showerror("Error", f"Could not save file: {e}")

    def how_to_play(self):
        messagebox.showinfo("How to play", "Left click to reveal a cell.\nRight click to toggle a flag.\n"
                                           "Middle click (or double-click) on a number to chord reveal neighbors when flags match the number.")

    def show_about(self):
        messagebox.showinfo("About", "Extended Minesweeper\nBuilt with Python and Tkinter.\nFeatures: difficulties, timer, high scores, themes.")

    # --- UI Helpers

    def _create_board_ui(self, rows, cols):
        theme = THEMES[self.theme_name]
        board = tk.Frame(self.board_container, bg=theme["bg"])
        board.pack()

        # Create grid of buttons
        for r in range(rows):
            row_frame = tk.Frame(board, bg=theme["bg"])
            row_frame.pack(side=tk.TOP)
            for c in range(cols):
                btn = tk.Button(row_frame, text="", width=2, height=1,
                                relief=tk.RAISED, bd=2,
                                font=("Consolas", 12, "bold"),
                                command=partial(self.on_left_click, (r, c)))
                btn.bind("<Button-3>", lambda e, pos=(r, c): self.on_right_click(pos))
                btn.bind("<Button-2>", lambda e, pos=(r, c): self.on_middle_click(pos))
                # Also support double-left as chord
                btn.bind("<Double-Button-1>", lambda e, pos=(r, c): self.on_middle_click(pos))
                btn.grid(row=r, column=c, padx=1, pady=1)
                # Save a reference
                self.buttons[(r, c)] = btn

        # Configure window geometry based on grid size
        win_w = min(1200, cols * (self.cell_size + 6) + 40)
        win_h = min(800, rows * (self.cell_size + 6) + 140)
        self.geometry(f"{win_w}x{win_h}")

        # Update mines label
        self.mines_label.config(text=f"Mines: {self.current_game.mines_total}")

    def center_window(self):
        self.update_idletasks()
        w = self.winfo_width()
        h = self.winfo_height()
        sw = self.winfo_screenwidth()
        sh = self.winfo_screenheight()
        x = (sw - w) // 2
        y = (sh - h) // 2
        self.geometry(f"+{x}+{y}")

    def update_status_labels(self):
        if not self.current_game:
            return
        self.mines_label.config(text=f"Mines: {self.current_game.mines_total}  Flags: {self.current_game.flag_count}")

    # --- Timer

    def start_timer_update(self):
        # Kick-off timer display (00:00 until we start)
        self._update_timer_label()

    def _update_timer_label(self):
        if not self.current_game:
            return
        t = int(self.current_game.elapsed_time())
        self.timer_label.config(text=f"Time: {format_time(t)}")
        # Continue updating if game not over
        if self.current_game and not self.current_game.is_over:
            self.timer_job = self.after(500, self._update_timer_label)
        else:
            self.timer_job = None
            # If game just ended, handle results
            if self.current_game and self.current_game.is_over:
                self.handle_game_end(self.current_game.won)

    # --- Click handlers

    def on_left_click(self, pos):
        game = self.current_game
        if game is None or game.is_over:
            return
        res, affected = game.reveal(pos)
        self._redraw_cells(affected)
        if res == "mine":
            # Reveal all mines
            self._reveal_all_mines()
            self.face_button.config(text="😵")
            self._update_timer_label()  # finalize time
        elif res == "win":
            self.face_button.config(text="😎")
            self._update_timer_label()
            self._maybe_save_highscore()
        else:
            # keep face neutral
            self.face_button.config(text="🙂")

        self.update_status_labels()

    def on_right_click(self, pos):
        game = self.current_game
        if game is None or game.is_over:
            return "break"
        changed = game.toggle_flag(pos)
        if changed:
            btn = self.buttons[pos]
            cell = game.grid[pos]
            if cell.is_flagged:
                btn.config(text="🚩", fg="red")
            else:
                btn.config(text="", fg="black")
            self.update_status_labels()
        return "break"  # prevent context menu

    def on_middle_click(self, pos):
        game = self.current_game
        if game is None or game.is_over:
            return
        revealed, status = game.chord(pos)
        self._redraw_cells(revealed)
        if status == "mine":
            self._reveal_all_mines()
            self.face_button.config(text="😵")
            self._update_timer_label()
        elif status == "win":
            self.face_button.config(text="😎")
            self._update_timer_label()
            self._maybe_save_highscore()
        self.update_status_labels()

    def _reveal_all_mines(self):
        for (r, c), cell in self.current_game.grid.items():
            if cell.is_mine:
                btn = self.buttons[(r, c)]
                btn.config(text="💣", bg=THEMES[self.theme_name]["mine"])

    def _redraw_cells(self, positions):
        """Update the button appearance for given positions"""
        theme = THEMES[self.theme_name]
        for pos in positions:
            if pos not in self.buttons:
                continue
            btn = self.buttons[pos]
            cell = self.current_game.grid[pos]
            if cell.is_revealed:
                btn.config(relief=tk.SUNKEN, state=tk.DISABLED, bg=theme["revealed_bg"])
                if cell.is_mine:
                    btn.config(text="💣", bg=theme["mine"])
                elif cell.neighbor_mines > 0:
                    # color number based on classic scheme
                    num = cell.neighbor_mines
                    color_map = {
                        1: "#0000ff", 2: "#007a00", 3: "#ff0000", 4: "#00007a",
                        5: "#7a0000", 6: "#007a7a", 7: "#000000", 8: "#7a7a7a"
                    }
                    btn.config(text=str(num), fg=color_map.get(num, theme["text"]))
                else:
                    btn.config(text="", fg=theme["text"])
            else:
                # not revealed
                if cell.is_flagged:
                    btn.config(text="🚩", bg=theme["cell_bg"], state=tk.NORMAL)
                else:
                    btn.config(text="", bg=theme["cell_bg"], relief=tk.RAISED, state=tk.NORMAL)

    # --- End-of-game handling and high scores

    def handle_game_end(self, won):
        if not self.current_game:
            return
        if won:
            elapsed = self.current_game.elapsed_time()
            messagebox.showinfo("You win!", f"Well done! Time: {format_time(elapsed)}")
            self._maybe_save_highscore()
        else:
            messagebox.showinfo("Game Over", "You hit a mine!")

    def _maybe_save_highscore(self):
        game = self.current_game
        if not game or not game.is_over or not game.won:
            return
        # Determine difficulty key by matching rows, cols, mines
        found = None
        for k, (r, c, m) in DIFFICULTIES.items():
            if (r, c, m) == (game.rows, game.cols, game.mines_total):
                found = k
                break
        if found is None:
            found = f"{game.rows}x{game.cols}_{game.mines_total}"

        elapsed = int(game.elapsed_time())
        name = simpledialog.askstring("High Score!", f"You set a high score for {found}!\nEnter your name:")
        if not name:
            name = "Anonymous"

        # Add to scores
        if found not in self.scores:
            self.scores[found] = []
        self.scores[found].append({"name": name, "time": elapsed, "date": time.strftime("%Y-%m-%d")})
        # sort and keep top 10
        self.scores[found] = sorted(self.scores[found], key=lambda x: x["time"])[:10]
        save_scores(self.scores)

    # --- Window closing

    def on_close(self):
        # ask to save scores maybe?
        save_scores(self.scores)
        self.destroy()

# ---------------------------
# Dialogs
# ---------------------------

class CustomDialog(simpledialog.Dialog):
    def body(self, master):
        tk.Label(master, text="Rows:").grid(row=0, column=0)
        tk.Label(master, text="Cols:").grid(row=1, column=0)
        tk.Label(master, text="Mines:").grid(row=2, column=0)
        self.e_rows = tk.Entry(master)
        self.e_cols = tk.Entry(master)
        self.e_mines = tk.Entry(master)
        self.e_rows.grid(row=0, column=1)
        self.e_cols.grid(row=1, column=1)
        self.e_mines.grid(row=2, column=1)
        # Defaults
        self.e_rows.insert(0, "16")
        self.e_cols.insert(0, "30")
        self.e_mines.insert(0, "99")
        return self.e_rows

    def apply(self):
        try:
            r = int(self.e_rows.get())
            c = int(self.e_cols.get())
            m = int(self.e_mines.get())
            if r <= 0 or c <= 0 or m <= 0:
                raise ValueError()
            self.result = (r, c, m)
        except Exception:
            messagebox.showerror("Invalid", "Please enter valid positive integers.")
            self.result = None

class HighScoresDialog(simpledialog.Dialog):
    def _init_(self, parent, scores):
        self.scores = scores
        super()._init_(parent, title="High Scores")

    def body(self, master):
        row = 0
        if not self.scores:
            tk.Label(master, text="No high scores yet.").grid(row=0, column=0)
            return
        for diff, entries in sorted(self.scores.items()):
            tk.Label(master, text=f"{diff}:", font=("Arial", 10, "bold")).grid(row=row, column=0, sticky="w", pady=(6,0))
            row += 1
            if not entries:
                tk.Label(master, text="  (no entries)").grid(row=row, column=0, sticky="w")
                row += 1
                continue
            for e in entries:
                display = f"  {e['name']} - {format_time(e['time'])} ({e.get('date','?')})"
                tk.Label(master, text=display).grid(row=row, column=0, sticky="w")
                row += 1

# ---------------------------
# Run App
# ---------------------------

if _name_ == "_main_":
    app = MinesweeperUI()
    app.mainloop()