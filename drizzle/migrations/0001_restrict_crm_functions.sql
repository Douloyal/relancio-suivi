REVOKE EXECUTE ON FUNCTION public.ensure_workspace() FROM anon;
REVOKE EXECUTE ON FUNCTION public.is_workspace_member(uuid) FROM anon;
REVOKE EXECUTE ON FUNCTION public.log_crm_change() FROM PUBLIC, anon, authenticated;
CREATE INDEX interactions_workspace ON public.interactions(workspace_id);