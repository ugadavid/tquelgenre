SET @ok56=0;
SET @c56=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_carte);
SET @j56=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte);
SET @s56=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_selection);
SET @x56=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_exemple);
SET @i56=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_image);
SET @a56=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_audio);
SET @e56=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_exclusion_etape);
SET @diff56=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_selection s LEFT JOIN `BASE_TQG`.irl32_v_carte c ON c.etape_id=s.etape_id AND c.sens_id=s.sens_id WHERE c.carte_id IS NULL OR NOT(s.manuel <=> 1));
SET @ok56=(@@SESSION.foreign_key_checks=1 AND @c56=430 AND @j56=282 AND @s56=282 AND @diff56=0 AND @e56=0 AND @x56=597 AND @i56=144
 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_collection)=305 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_etape)=59 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_sens)=212
 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_jouable)>0 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_genres)>0 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_exemple)>0
 AND (SELECT COUNT(*) FROM (SELECT DISTINCT etape_id,sens_id FROM `BASE_TQG`.irl32_v_selection) pairs56)=282);
SHOW FULL TABLES FROM `BASE_TQG` LIKE 'irl32%';
SELECT @ok56 conforme,@c56 cartes,@x56 exemples,@i56 images,@j56 jouables,@s56 selections,@diff56 ecarts,@a56 sons;
