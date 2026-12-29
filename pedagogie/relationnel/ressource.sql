-- Un exemple à la fois, pour une langue d’appui choisie ou NULL.
SELECT v.id,t.contenu FROM media_portee p JOIN editorial_version v ON v.id=p.version
JOIN media_ressource r ON r.id=v.ressource JOIN media_texte t ON t.version=v.id
JOIN ped_usage u ON u.id=:usage AND u.sens=p.sens
WHERE v.statut='valide' AND r.type=:type
AND (p.usage IS NULL OR p.usage=u.id)
AND (p.langue_appui IS NULL OR p.langue_appui=:langue)
AND (NOT EXISTS (SELECT 1 FROM media_activite a WHERE a.version=v.id)
 OR EXISTS (SELECT 1 FROM media_activite a WHERE a.version=v.id AND a.activite=:activite))
ORDER BY (p.usage IS NOT NULL) DESC,(p.langue_appui IS NOT NULL) DESC,v.revision DESC,v.id DESC LIMIT 1;
