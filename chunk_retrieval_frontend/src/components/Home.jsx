import React from "react";
import { Container, Typography, Card, CardContent } from "@mui/material";
import "./ChunkExercise.css";

const Home = ({ goToExercise }) => {
    return (
        <Container className="home-container">
            <Typography
                variant="h3"
                gutterBottom
                className="home-title animated-title"
            >
                Chunk Size Impact on Retrieval
            </Typography>
            <Card className="home-card">
                <CardContent>
                    <Typography variant="h5" gutterBottom className="section-title">
                        Exercise Overview
                    </Typography>

                    <Typography paragraph>
                        This exercise demonstrates how <strong>chunk size</strong> affects
                        semantic retrieval quality when using sentence embeddings.
                    </Typography>

                    <Typography paragraph>
                        A long document is split into smaller pieces called <strong>chunks</strong>.
                        These chunks are converted into vector embeddings using the
                        <strong> all-MiniLM-L6-v2 </strong> model.
                    </Typography>

                    <Typography paragraph>
                        You will test three chunk sizes:
                    </Typography>

                    <ul className="chunk-list">
                        <li><strong>Small:</strong> 100 characters (very focused)</li>
                        <li><strong>Medium:</strong> 200 characters (balanced)</li>
                        <li><strong>Large:</strong> 400 characters (more context)</li>
                    </ul>

                    <Typography paragraph>
                        A query such as <em>“What is machine learning?”</em> is used to retrieve
                        the top 3 most relevant chunks for each size.
                    </Typography>

                    <Typography paragraph>
                        The goal is to understand:
                    </Typography>

                    <ul className="goal-list">
                        <li>Which chunk size is most focused?</li>
                        <li>Which provides the most complete answer?</li>
                        <li>Which offers the best balance?</li>
                    </ul>

                    <Typography
                        className="start-link"
                        onClick={goToExercise}
                    >
                        ▶ Start the Exercise
                    </Typography>
                </CardContent>
            </Card>
        </Container>
    );
};

export default Home;
