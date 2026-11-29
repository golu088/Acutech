"use client";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { Card, CardContent, Grid, Sheet, Typography } from "@mui/joy";
import * as React from "react";
const Home_page_articles_seg = () => {
  const articleData = [
    {
      title: "Get Started",
      description:
        "learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.",
    },
    {
      title: "Get Started",
      description:
        "learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.",
    },
    {
      title: "Get Started",
      description:
        "learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.",
    },
    {
      title: "Get Started",
      description:
        "learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.",
    },
    {
      title: "Get Started",
      description:
        "learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.",
    },
    {
      title: "Get Started",
      description:
        "learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.learn ho to get started with it.",
    },
  ];
  return (
    <Grid container sx={containerSpacing2CSS}>
      <Grid md={12}>
        <FormLabelAT sx={{ fontSize: "36px" }}>Articles</FormLabelAT>
      </Grid>
      {articleData?.map((x, index) => (
        <Grid md={4} key={index}>
          <Card variant="outlined">
            <CardContent>
              <Typography level="title-md">{x?.title}</Typography>
              <Typography>{x?.description}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};
export default React.memo(Home_page_articles_seg);
Home_page_articles_seg.displayname = "Home_page_articles_seg";
