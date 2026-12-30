-- Option expérimentale après 03_charge.sql, hors production.
CREATE TABLE irl_usage_noeud (
 usage_id INT NOT NULL, axe CHAR(3) NOT NULL, code VARCHAR(48) NOT NULL,
 PRIMARY KEY(usage_id,axe,code),
 FOREIGN KEY(usage_id) REFERENCES irl_usage(id),
 FOREIGN KEY(axe,code) REFERENCES irl_noeud(axe,code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE VIEW irl_v_usage_lieu AS
 WITH RECURSIVE chemin(usage_id,axe,code) AS (
 SELECT usage_id,axe,code FROM irl_usage_noeud WHERE axe='M03'
 UNION DISTINCT
 SELECT c.usage_id,c.axe,a.parent_code FROM chemin c JOIN irl_arete a ON c.axe=a.axe AND c.code=a.enfant_code
 ) SELECT c.code,v.sens_id,v.usage_id,v.image_ref,x.rang,x.phrase
 FROM chemin c JOIN irl_v_carte v ON c.usage_id=v.usage_id
 JOIN irl_v_exemple x ON x.usage_id=v.usage_id;
