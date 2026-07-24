
-- INSERT
INSERT INTO notes (id, title, content, user_id)
VALUES
('note001', 'Welcome', 'This is my first note.', 'user001'),
('note002', 'Shopping List', 'Milk, Bread, Eggs', 'user001'),
('note003', 'Software Engineering', 'Finish Notes Project', 'user002');

-- SELECT
SELECT * FROM notes;

-- SELECT by ID
SELECT *
FROM notes
WHERE id = 'note001';

-- Search Notes
SELECT *
FROM notes
WHERE title LIKE '%Shopping%';

-- UPDATE
UPDATE notes
SET
    title = 'Updated Shopping List',
    content = 'Milk, Bread, Eggs, Butter',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 'note002';

-- DELETE
DELETE FROM notes
WHERE id = 'note003';