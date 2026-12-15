-- Run only after applying both SQL files to an EMPTY DEV PostgreSQL database.
DO $$
DECLARE n integer;
BEGIN
  SELECT count(*) INTO n FROM advisor.provinces;
  IF n <> 31 THEN RAISE EXCEPTION 'provinces: expected 31, got %', n; END IF;
  SELECT count(*) INTO n FROM advisor.cities;
  IF n <> 1119 THEN RAISE EXCEPTION 'cities: expected 1119, got %', n; END IF;
  SELECT count(*) INTO n FROM advisor.climate_zones;
  IF n <> 6 THEN RAISE EXCEPTION 'climates: expected 6, got %', n; END IF;
  SELECT count(*) INTO n FROM advisor.project_types;
  IF n <> 6 THEN RAISE EXCEPTION 'project types: expected 6, got %', n; END IF;
  SELECT count(*) INTO n FROM advisor.application_categories;
  IF n <> 6 THEN RAISE EXCEPTION 'applications: expected 6, got %', n; END IF;
  SELECT count(*) INTO n FROM advisor.stone_families;
  IF n <> 5 THEN RAISE EXCEPTION 'families: expected 5, got %', n; END IF;
  SELECT count(*) INTO n FROM advisor.quality_tiers;
  IF n <> 3 THEN RAISE EXCEPTION 'tiers: expected 3, got %', n; END IF;
  SELECT count(*) INTO n FROM advisor.quality_grade_levels;
  IF n <> 3 THEN RAISE EXCEPTION 'grade levels: expected 3, got %', n; END IF;
  SELECT count(*) INTO n FROM advisor.expert_rules;
  IF n <> 0 THEN RAISE EXCEPTION 'unexpected expert rules seeded: %', n; END IF;
  IF (SELECT count(*) FROM advisor.cities WHERE province_id = 28 AND name_fa = 'محلات') <> 1
    THEN RAISE EXCEPTION 'missing test city: مرکزی / محلات'; END IF;
END $$;
