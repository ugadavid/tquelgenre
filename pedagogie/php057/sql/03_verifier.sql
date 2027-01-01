SHOW FULL TABLES FROM `BASE_TQG` LIKE 'irl32%';
SELECT @@SESSION.foreign_key_checks fk_actives,
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_carte) cartes,
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte) jouables,
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_selection) selections,
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_exemple) exemples,
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_image) images,
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_audio) sons,
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_jouable) sens_jouables,
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_genres) genres,
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_exemple) exemples_jouables;
