# 🏛️ Ancient Language Translator (Pig Latin Engine)
## 📝 The Challenge
This project implements a robust translation engine for an ancient derivative of the English language. Unlike basic string manipulation, this solution handles complex sentence structures, preserves grammatical punctuation, and maintains proper noun capitalization—essential for high-quality localization logic.

Core Linguistic Rules:
* Prefix/Stem Separation: Words are split at the first vowel (including 'y').

* Order Reversal: The prefix moves to the end, followed by the "ay" suffix (e.g., sandwich → andwich + s + ay).

* Vowel-Only Handling: Words without consonants receive a yay suffix (e.g., I → Iyay).

* State Preservation: Full support for sentence punctuation and proper case formatting (e.g., Hello → Ellohay).

## 🛠️ Technical Architecture
As a Engineer, I prioritized Separation of Concerns (SoC) and Stream I/O efficiency.

* Modular Logic: The core translation engine is decoupled from the I/O layer, making it fully testable via Jest.

* Regex Parsing: Utilizes word-boundary capturing groups (\b\w+\b) to ensure non-word characters (spaces, symbols) are preserved exactly as they appear.

* Memory Efficiency: Implements synchronous Buffer reading (fs.readFileSync(0)) to handle large-scale test inputs in competitive programming environments.

## 🚀 Why This Matters
I write code that is:

* Maintainable: Self-documenting and easy for peers to review.

* Performant: Optimized for speed and low resource consumption.

* Scalable: The logic can be easily expanded to handle full sentences, complex punctuation, and advanced casing rules.
