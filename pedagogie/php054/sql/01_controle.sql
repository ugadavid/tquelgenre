SET @ok54=0;
SELECT COUNT(*),MAX(CHAR_LENGTH(titre)) INTO @g,@mg FROM `BASE_TQG`.irl32_groupe;
SELECT COUNT(*),MAX(CHAR_LENGTH(titre)) INTO @c,@mc FROM `BASE_TQG`.irl32_collection;
SELECT COUNT(*),MAX(CHAR_LENGTH(titre)) INTO @e,@me FROM `BASE_TQG`.irl32_etape;
SET @exces=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_groupe WHERE CHAR_LENGTH(titre)>64)+(SELECT COUNT(*) FROM `BASE_TQG`.irl32_collection WHERE CHAR_LENGTH(titre)>64)+(SELECT COUNT(*) FROM `BASE_TQG`.irl32_etape WHERE CHAR_LENGTH(titre)>64);
SET @ok54=(@@SESSION.foreign_key_checks=1 AND @g=1 AND @c=305 AND @e=59 AND @exces=0);
SELECT @ok54 pret,@g groupes,@mg max_groupe,@c collections,@mc max_collection,@e etapes,@me max_etape,@exces trop_longs;
