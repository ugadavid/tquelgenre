<?php
http_response_code(410);
header('Cache-Control: no-store');
header('Content-Type: application/json; charset=utf-8');
echo json_encode(['erreur'=>'Version remplacée. Ouvre /admin/038a/ pour éviter le stockage binaire en base.']);
