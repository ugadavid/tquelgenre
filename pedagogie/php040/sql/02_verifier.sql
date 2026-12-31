SELECT DATABASE() AS base_active,
 (SELECT COUNT(*) FROM irl37_fiche) AS anciennes_fiches,
 (SELECT COUNT(*) FROM irl37_fiche WHERE photo IS NOT NULL OR son IS NOT NULL OR
 CASE WHEN JSON_VALID(meta) THEN JSON_TYPE(meta)<>'OBJECT' OR JSON_LENGTH(JSON_REMOVE(meta,'$.pin','$.log'))<>0 ELSE TRUE END) AS a_preserver,
 (SELECT COUNT(*) FROM irl32_sens WHERE image_ref LIKE 'fiche37/%') AS images_a_verifier,
 (SELECT COUNT(*) FROM irl32_sens WHERE favori=1) AS favoris,
 (SELECT COUNT(*) FROM irl38a_media) AS medias,
 (SELECT COUNT(*) FROM irl32_v_selection) AS selections;
