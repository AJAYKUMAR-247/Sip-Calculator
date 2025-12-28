import React, { useState, useMemo } from 'react';
import { 
  Box, 
  Card, 
  CardContent, 
  TextField, 
  Typography, 
  Grid, 
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert
} from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function StepUpSIPCalculator() {
  const [initialSIP, setInitialSIP] = useState(2000);
  const [annualIncrement, setAnnualIncrement] = useState(1000);
  const [years, setYears] = useState(15);
  const [returnRate, setReturnRate] = useState(12);

  const calculateStepUpSIP = (initial, increment, duration, rate) => {
    let totalInvested = 0;
    let futureValue = 0;
    const monthlyRate = rate / 100 / 12;
    const data = [];
    
    for (let year = 1; year <= duration; year++) {
      const monthlySIP = initial + (increment * (year - 1));
      
      for (let month = 1; month <= 12; month++) {
        totalInvested += monthlySIP;
        futureValue = (futureValue + monthlySIP) * (1 + monthlyRate);
      }
      
      data.push({
        year: year,
        invested: Math.round(totalInvested),
        value: Math.round(futureValue),
        gains: Math.round(futureValue - totalInvested)
      });
    }
    
    return { totalInvested, futureValue, data };
  };

  const result = useMemo(() => 
    calculateStepUpSIP(initialSIP, annualIncrement, years, returnRate),
    [initialSIP, annualIncrement, years, returnRate]
  );

  const scenarios = [
    { rate: 10, label: 'Conservative (10%)' },
    { rate: 12, label: 'Moderate (12%)' },
    { rate: 15, label: 'Optimistic (15%)' }
  ].map(scenario => ({
    ...scenario,
    ...calculateStepUpSIP(initialSIP, annualIncrement, years, scenario.rate)
  }));

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <Box sx={{ p: 3, maxWidth: 1200, mx: 'auto', bgcolor: '#f5f7fa', minHeight: '100vh' }}>
      <Card sx={{ boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#1976d2', fontWeight: 'bold' }}>
            Step-Up SIP Calculator
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Calculate your wealth accumulation with annual SIP increments
          </Typography>

          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Initial Monthly SIP (₹)"
                type="number"
                value={initialSIP}
                onChange={(e) => setInitialSIP(Number(e.target.value))}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Annual Increment (₹)"
                type="number"
                value={annualIncrement}
                onChange={(e) => setAnnualIncrement(Number(e.target.value))}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Investment Period (Years)"
                type="number"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                inputProps={{ min: 1, max: 40 }}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Expected Annual Return (%)"
                type="number"
                value={returnRate}
                onChange={(e) => setReturnRate(Number(e.target.value))}
                inputProps={{ min: 1, max: 30, step: 0.5 }}
                variant="outlined"
              />
            </Grid>
          </Grid>

          <Grid container spacing={2} sx={{ mb: 4 }}>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 2, bgcolor: '#1976d2', color: 'white' }}>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                  Total Invested
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                  {formatCurrency(result.totalInvested)}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 2, bgcolor: '#2e7d32', color: 'white' }}>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                  Expected Returns
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                  {formatCurrency(result.futureValue - result.totalInvested)}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 2, bgcolor: '#7b1fa2', color: 'white' }}>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                  Final Corpus
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                  {formatCurrency(result.futureValue)}
                </Typography>
              </Paper>
            </Grid>
          </Grid>

          <Paper sx={{ p: 2, bgcolor: '#e3f2fd', mb: 4 }}>
            <Typography variant="h6" sx={{ color: '#1976d2', mb: 2, fontWeight: 600 }}>
              Your SIP Journey
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6} sm={3}>
                <Typography variant="body2">
                  <strong>Year 1:</strong> {formatCurrency(initialSIP)}/month
                </Typography>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Typography variant="body2">
                  <strong>Year 5:</strong> {formatCurrency(initialSIP + annualIncrement * 4)}/month
                </Typography>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Typography variant="body2">
                  <strong>Year 10:</strong> {formatCurrency(initialSIP + annualIncrement * 9)}/month
                </Typography>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Typography variant="body2">
                  <strong>Year {years}:</strong> {formatCurrency(initialSIP + annualIncrement * (years - 1))}/month
                </Typography>
              </Grid>
            </Grid>
          </Paper>

          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Growth Projection
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={result.data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" label={{ value: 'Year', position: 'insideBottom', offset: -5 }} />
                <YAxis tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`} />
                <Tooltip 
                  formatter={(value) => formatCurrency(value)}
                  labelFormatter={(label) => `Year ${label}`}
                />
                <Legend />
                <Line type="monotone" dataKey="invested" stroke="#1976d2" strokeWidth={2} name="Total Invested" />
                <Line type="monotone" dataKey="value" stroke="#2e7d32" strokeWidth={2} name="Portfolio Value" />
              </LineChart>
            </ResponsiveContainer>
          </Box>

          <Box>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Different Return Scenarios
            </Typography>
            <TableContainer component={Paper} variant="outlined">
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                    <TableCell sx={{ fontWeight: 'bold' }}>Scenario</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 'bold' }}>Total Invested</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 'bold' }}>Returns</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 'bold' }}>Final Corpus</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {scenarios.map((scenario, idx) => (
                    <TableRow key={idx} hover>
                      <TableCell sx={{ fontWeight: 500 }}>{scenario.label}</TableCell>
                      <TableCell align="right">{formatCurrency(scenario.totalInvested)}</TableCell>
                      <TableCell align="right" sx={{ color: '#2e7d32', fontWeight: 500 }}>
                        {formatCurrency(scenario.futureValue - scenario.totalInvested)}
                      </TableCell>
                      <TableCell align="right" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                        {formatCurrency(scenario.futureValue)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          <Alert severity="warning" sx={{ mt: 3 }}>
            <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
              Important Note:
            </Typography>
            <Typography variant="body2">
              These are projections based on assumed returns. Actual returns may vary. Mutual fund investments are subject to market risks. Past performance doesn't guarantee future results. LTCG tax of 12.5% applies on gains above ₹1.25 lakh per year.
            </Typography>
          </Alert>
        </CardContent>
      </Card>
    </Box>
  );
}