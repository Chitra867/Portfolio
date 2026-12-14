-- Up Migration

CREATE TABLE public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  email VARCHAR(254) NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT contact_messages_name_not_blank
    CHECK (btrim(name) <> ''),

  CONSTRAINT contact_messages_email_not_blank
    CHECK (btrim(email) <> ''),

  CONSTRAINT contact_messages_message_length
    CHECK (char_length(btrim(message)) BETWEEN 10 AND 1000)
);

-- Down Migration

DROP TABLE public.contact_messages;