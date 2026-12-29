-- TQG-PED-008 | SQLite 3.38+ | Exécuter sur une base neuve.
PRAGMA foreign_keys=ON;
BEGIN;
CREATE TABLE Actor(id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);
CREATE TABLE Workspace(id INTEGER PRIMARY KEY, name TEXT UNIQUE NOT NULL, demo INTEGER NOT NULL CHECK(demo IN (0,1)));
CREATE TABLE EditorialObject(
 space INTEGER NOT NULL REFERENCES Workspace, id TEXT NOT NULL,
 kind TEXT NOT NULL CHECK(kind IN ('universe','situation','scene','card','definition','example','audio','picture')),
 label TEXT NOT NULL, PRIMARY KEY(space,id));
-- Une définition peut servir à plusieurs cartes, sans recopier sa relecture.
CREATE TABLE ContextLink(space INTEGER NOT NULL,parent TEXT NOT NULL,child TEXT NOT NULL,position INTEGER NOT NULL,
 PRIMARY KEY(space,parent,child),CHECK(parent<>child),
 FOREIGN KEY(space,parent) REFERENCES EditorialObject(space,id),
 FOREIGN KEY(space,child) REFERENCES EditorialObject(space,id));
CREATE TABLE ContentRevision(space INTEGER NOT NULL,object TEXT NOT NULL,version INTEGER NOT NULL CHECK(version>0),
 author INTEGER NOT NULL REFERENCES Actor, at INTEGER NOT NULL, payload TEXT NOT NULL CHECK(json_valid(payload)),
 PRIMARY KEY(space,object,version),FOREIGN KEY(space,object) REFERENCES EditorialObject(space,id));
CREATE TABLE WorkSession(space INTEGER NOT NULL REFERENCES Workspace, actor INTEGER NOT NULL REFERENCES Actor,
 started INTEGER NOT NULL, ended INTEGER, active_seconds INTEGER NOT NULL DEFAULT 0 CHECK(active_seconds>=0),
 PRIMARY KEY(space,actor,started),CHECK(ended IS NULL OR ended>=started+active_seconds*1000));
CREATE TABLE ReviewEvent(
 id INTEGER PRIMARY KEY AUTOINCREMENT, space INTEGER NOT NULL,actor INTEGER NOT NULL REFERENCES Actor,
 object TEXT NOT NULL, version INTEGER NOT NULL, at INTEGER NOT NULL, local_day TEXT NOT NULL CHECK(date(local_day) IS NOT NULL AND date(local_day)=local_day),
 session_start INTEGER, action TEXT NOT NULL CHECK(action IN ('first','view','clear','hold','ok','ask','undo','edit','revision','new','image','take','pub','withdraw')),
 decision INTEGER CHECK(decision IN(0,1,2,3,5)),note TEXT NOT NULL DEFAULT '',duration_ms INTEGER CHECK(duration_ms>=0),
 FOREIGN KEY(space,object,version) REFERENCES ContentRevision(space,object,version),
 FOREIGN KEY(space,actor,session_start) REFERENCES WorkSession(space,actor,started),
 CHECK(CASE action WHEN 'clear' THEN decision IS 0 WHEN 'ok' THEN decision IS 3 WHEN 'hold' THEN decision IS 2
 WHEN 'ask' THEN decision IS 5 WHEN 'undo' THEN decision IS NOT NULL WHEN 'view' THEN decision IS NULL OR decision IS 1
 WHEN 'first' THEN decision IS NULL OR decision IS 1 ELSE decision IS NULL END));
CREATE INDEX timeline ON ReviewEvent(space,actor,local_day,action);
CREATE INDEX object_events ON ReviewEvent(space,actor,object,id DESC);
CREATE UNIQUE INDEX one_first ON ReviewEvent(space,actor,object) WHERE action='first';
CREATE TRIGGER immutable_events BEFORE UPDATE ON ReviewEvent BEGIN SELECT RAISE(ABORT,'Ajouter un événement compensatoire');END;
CREATE TRIGGER no_delete BEFORE DELETE ON ReviewEvent BEGIN SELECT RAISE(ABORT,'Historique permanent');END;
CREATE TRIGGER immutable_content BEFORE UPDATE ON ContentRevision BEGIN SELECT RAISE(ABORT,'Créer une révision');END;
CREATE TRIGGER keep_content BEFORE DELETE ON ContentRevision BEGIN SELECT RAISE(ABORT,'Révision permanente');END;
CREATE TRIGGER next_version BEFORE INSERT ON ContentRevision WHEN NEW.version<>1+coalesce((SELECT max(version) FROM ContentRevision WHERE space=NEW.space AND object=NEW.object),0)
 BEGIN SELECT RAISE(ABORT,'Numéro de version non consécutif');END;
CREATE VIEW CurrentContent AS SELECT space,object,max(version) AS version FROM ContentRevision GROUP BY space,object;
-- La lecture seule sans décision ne remplace jamais une réserve.
CREATE VIEW ReviewState AS
 SELECT c.space,a.id AS actor,c.object,c.version,e.version AS reviewed_version,
 CASE WHEN e.decision=3 AND c.version>e.version THEN 4 ELSE coalesce(e.decision,0) END AS status,
 e.note,e.at,e.id AS last_decision
 FROM CurrentContent c CROSS JOIN Actor a LEFT JOIN ReviewEvent e ON e.id=(
 SELECT max(r.id) FROM ReviewEvent r WHERE r.actor=a.id AND r.space=c.space AND r.object=c.object AND r.decision IS NOT NULL);
CREATE VIEW Publication AS SELECT c.*,e.version AS published_version FROM CurrentContent c LEFT JOIN ReviewEvent e
 ON e.id=(SELECT max(r.id) FROM ReviewEvent r WHERE r.space=c.space AND r.object=c.object AND r.action IN ('pub','withdraw')) AND e.action='pub';
CREATE VIEW DailyActivity AS SELECT space,actor,local_day,action,count(*) AS actions,count(DISTINCT object) AS distinct_objects,
 sum(coalesce(duration_ms,0)) AS duration_ms FROM ReviewEvent GROUP BY space,actor,local_day,action;
INSERT INTO Workspace VALUES(1,'Personnel',0),(2,'Démonstration',1);
INSERT INTO Actor VALUES(1,'David'),(2,'GPTouille');
COMMIT;
