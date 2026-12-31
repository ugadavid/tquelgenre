INSERT INTO tests SELECT @ancien=0 AND @nouveau=3 AND @fk=1 AND @ex=597 AND @orp=0 AND @cartes=430 AND @jeu=282 AND @sel=282;
INSERT INTO tests SELECT COUNT(*)=597 FROM irl32_exemple a JOIN avant b ON a.carte_id=b.usage_id AND a.rang=b.rang AND CAST(a.phrase AS BINARY)=CAST(b.phrase AS BINARY);
