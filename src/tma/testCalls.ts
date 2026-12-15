// Testing calls
export const testCalls: Record<number, Record<string, string>> = {
  1: {
    'Q1bi' : `# TUTOR TESTS\nprint('Tutor Tests')\ntest(check_health_goals, tma01_q1bi_test_table)`,
    'Q2a' : `# TUTOR TESTS\nprint('Tutor Tests')\ntest(list_books_overdue, tma01_q2a_test_table)`,
    'Q4a' : `# TUTOR TESTS\nprint('Tutor Tests')\ntest(test_browser_history, tma01_q4a_test_table)`,
  },
  2: {
    'Q2a' : `# TUTOR TESTS\nprint('\\nTutor Tests')\ntma02_al_q2a()`,
    'Q4a' : `# TUTOR TESTS\nprint('\\nTutor Tests')\ntma02_al_q4a(cyclic_map)`,
    'Q4b' : `# TUTOR TESTS\nprint('\\nTutor Tests')\ntma02_al_q4b(double_map)`,
    'Q5a' : `# TUTOR TESTS\nprint('\\nTutor Tests')\ntma02_al_q5a()`,
    'Q6b' : `# TUTOR TESTS\nprint('\\nTutor Tests')\ntma02_al_q6b()`,
  },
  3: {
  }
};
