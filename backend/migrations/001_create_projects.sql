-- Up Migration

CREATE TABLE public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    title VARCHAR(150) NOT NULL
        CHECK (btrim(title) <> ''),

    description TEXT NOT NULL
        CHECK (btrim(description) <> ''),

    technologies TEXT[] NOT NULL DEFAULT '{}'::TEXT[],

    github_url TEXT,
    live_url TEXT,
    image_url TEXT,

    is_published BOOLEAN NOT NULL DEFAULT FALSE,

    display_order INTEGER NOT NULL DEFAULT 0
        CHECK (display_order >= 0),

    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Down Migration

DROP TABLE public.projects;