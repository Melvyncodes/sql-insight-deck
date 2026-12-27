-- Fictional quality inspections, one row per product per kiln load.
CREATE TABLE inspections (
    load TEXT NOT NULL,
    month TEXT NOT NULL,
    form TEXT NOT NULL,
    fired INTEGER NOT NULL CHECK (fired > 0),
    cracks INTEGER NOT NULL CHECK (cracks >= 0),
    glaze INTEGER NOT NULL CHECK (glaze >= 0),
    PRIMARY KEY (load, form),
    CHECK (cracks + glaze <= fired)
);

-- Each second has exactly one primary issue. All other pieces passed.
INSERT INTO inspections VALUES
    ('K01','April','Mugs',80,3,5), ('K01','April','Bowls',30,2,1),
    ('K02','April','Tiles',10,2,1), ('K02','April','Mugs',40,1,3),
    ('K03','April','Bowls',20,1,1), ('K03','April','Tiles',30,4,1),
    ('K04','May','Mugs',60,1,2), ('K04','May','Bowls',40,2,2),
    ('K05','May','Tiles',50,3,2), ('K05','May','Mugs',40,1,1),
    ('K06','May','Bowls',20,2,2), ('K06','May','Tiles',10,1,0);
