import React, { useState } from 'react';
import { Box, Typography, Paper, TextField, Button, CircularProgress } from '@mui/material';
import { useSnackbar } from 'notistack';
import api from '../services/api';

const MIN_LENGTH = 8;

export default function ChangePassword() {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [saving, setSaving] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.newPassword.length < MIN_LENGTH) {
      return enqueueSnackbar(`New password must be at least ${MIN_LENGTH} characters long`, { variant: 'error' });
    }
    if (form.newPassword !== form.confirmPassword) {
      return enqueueSnackbar('New password and confirmation do not match', { variant: 'error' });
    }

    setSaving(true);
    try {
      await api.post('/auth/change-password', {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      enqueueSnackbar('Your password has been changed', { variant: 'success' });
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      enqueueSnackbar(err.response?.data?.msg || 'Could not change password', { variant: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>Change Password</Typography>
      <Paper elevation={0} sx={{ p: 4, maxWidth: 520, border: '1px solid #e0e0e0', borderRadius: 2 }}>
        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            name="currentPassword" label="Current Password" type="password" fullWidth required
            margin="normal" autoComplete="current-password"
            value={form.currentPassword} onChange={handleChange} disabled={saving}
          />
          <TextField
            name="newPassword" label="New Password" type="password" fullWidth required
            margin="normal" autoComplete="new-password" helperText={`At least ${MIN_LENGTH} characters`}
            value={form.newPassword} onChange={handleChange} disabled={saving}
          />
          <TextField
            name="confirmPassword" label="Confirm New Password" type="password" fullWidth required
            margin="normal" autoComplete="new-password"
            value={form.confirmPassword} onChange={handleChange} disabled={saving}
          />
          <Button type="submit" variant="contained" sx={{ mt: 2 }} disabled={saving}>
            {saving ? <CircularProgress size={24} color="inherit" /> : 'Change Password'}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
