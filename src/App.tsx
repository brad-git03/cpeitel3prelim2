import { useState } from 'react';
import { skillList } from './data';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import "./App.css";

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const hasNext = index < skillList.length - 1;

  function handleNextClick() {
    if (hasNext) {
      setIndex(index + 1);
    } else {
      setIndex(0);
    }
  }

  function handleBackClick() {
    if (index == 0) {
      setIndex(skillList.length - 1);
    } else {
      setIndex(index - 1);
    }
  }

  let skill = skillList[index];

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        padding: 2
      }}
    >
      <Card variant="outlined" sx={{ maxWidth: 600, minHeight: 400}}>
        <CardHeader
          title="10 THINGS THAT REQUIRE ZERO TALENT"
          subheader="Bradley Manalese - C-PEITEL3"
        />
        <CardMedia
          component="img"
          height="250"
          sx={{ padding: "1em 1em 0 1em", objectFit: "contain" }}
          image={skill.url}
          alt={skill.alt}
        />
        <CardContent>
          <Typography variant="h4" gutterBottom>
          {skill.thing}
          </Typography>
          <Typography variant="h5" gutterBottom>
          {index + 1 + " of " + skillList.length}
          </Typography>
          <Typography sx={{ marginTop: 2, marginBottom: 2 }}>{skill.detail}</Typography>
        </CardContent>

        <CardActions disableSpacing>
          <Stack direction="row" spacing={2}>
            <Button variant="contained" onClick={handleBackClick}>
              Back
            </Button>
            <Button variant="contained" onClick={handleNextClick}>
              Next
            </Button>
          </Stack>
        </CardActions>
      </Card>
    </Box>
  );
}