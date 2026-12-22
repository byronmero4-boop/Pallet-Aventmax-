-- PALLET AVENTMAX: guardar el cargo funcional del usuario sin alterar sus permisos.
alter table public.profiles add column if not exists position text;
update public.profiles
set position = 'Jefe de Producción', department = 'Producción', role = 'supervisor', active = true, updated_at = now()
where user_id = 'e478349b-23d9-4832-8cde-792d357b9f61';

select user_id, display_name, position, role, department, active
from public.profiles
where user_id = 'e478349b-23d9-4832-8cde-792d357b9f61';
