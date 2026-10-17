import React, { useState } from 'react';
import { filterItems, type Item } from './filterItems';
// Supplied props contract. Complete the component using the candidate paper.

interface TaskListProps {
    items: readonly Item[];
    loading: boolean;
    error: string | null;
}

export const TaskList: React.FC<TaskListProps> = ({ items, loading, error }) => {
    const [query, setQuery] = useState('');
    const [unfinishedOnly, setUnfinishedOnly] = useState(false);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }


    const filtered = filterItems(items, query, unfinishedOnly);

    return (
        <div>
            <div>
                <label htmlFor="query">Search Titles:</label>
                <input
                    id="query"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </div>

            <div>
                <label htmlFor="unfinishedOnly">Show unfinished only:</label>
                <input
                    id="unfinishedOnly"
                    type="checkbox"
                    checked={unfinishedOnly}
                    onChange={(e) => setUnfinishedOnly(e.target.checked)}
                />
            </div>

            {filtered.length === 0 ? (
                <div>No tasks found.</div>
            ) : (
                <ul>
                    {filtered.map((item) => (
                        <li key={item.id}>
                            {item.title} {item.completed ? '(Completed)' : '(Unfinished)'}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}