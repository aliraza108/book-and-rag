# Data Model for AI Textbook Platform

This document defines the data structures for the key entities in the system.

## 1. User

Represents a registered user of the platform.

*   **`user_id`**: `UUID` (Primary Key)
*   **`email`**: `String` (Unique, Indexed)
*   **`password_hash`**: `String`
*   **`created_at`**: `Timestamp`
*   **`updated_at`**: `Timestamp`

## 2. PersonalizationProfile

Stores user-specific background and preferences to tailor the content. Each user has one profile.

*   **`profile_id`**: `UUID` (Primary Key)
*   **`user_id`**: `UUID` (Foreign Key to `User`, One-to-One)
*   **`software_experience`**: `Enum` (`beginner`, `intermediate`, `advanced`)
*   **`hardware_experience`**: `Enum` (`beginner`, `intermediate`, `advanced`)
*   **`preferred_language`**: `String` (e.g., "en", "ur")
*   **`created_at`**: `Timestamp`
*   **`updated_at`**: `Timestamp`

## 3. BookContent

Represents a piece of content in the textbook (e.g., a chapter section). These are primarily managed as Markdown files, but their metadata is indexed.

*   **`content_id`**: `String` (Unique identifier, e.g., "module1-chapter2-section1")
*   **`module`**: `String`
*   **`chapter`**: `String`
*   **`title`**: `String`
*   **`version`**: `String`
*   **`file_path`**: `String` (Path to the Markdown file)

*Note: The vector embeddings for `BookContent` are stored in Qdrant and are not part of the relational model.*

## 4. ChatSession

Represents a single conversation between a user and the AI chatbot.

*   **`session_id`**: `UUID` (Primary Key)
*   **`user_id`**: `UUID` (Foreign Key to `User`, nullable for anonymous users)
*   **`created_at`**: `Timestamp`
*   **`history`**: `JSONB` (Array of question-answer pairs)

## 5. TranslationCache

Caches translated versions of content to improve performance.

*   **`cache_id`**: `UUID` (Primary Key)
*   **`content_id`**: `String` (Foreign Key to `BookContent`)
*   **`language`**: `String` (e.g., "ur")
*   **`translated_content`**: `Text`
*   **`created_at`**: `Timestamp`
