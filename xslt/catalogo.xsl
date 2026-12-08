<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

    <xsl:output method="html" encoding="UTF-8" indent="yes"/>

    <xsl:template match="/biblioteca">

        <div class="libros">

            <xsl:for-each select="libro">

                <article class="libro">

                    <h3>
                        <xsl:value-of select="titulo"/>
                    </h3>

                    <p>
                        <strong>Autor:</strong>
                        <xsl:text> </xsl:text>
                        <xsl:value-of select="autor"/>
                    </p>

                    <p>
                        <strong>Categoría:</strong>
                        <xsl:text> </xsl:text>
                        <xsl:value-of select="categoria"/>
                    </p>

                    <p>
                        <strong>Año:</strong>
                        <xsl:text> </xsl:text>
                        <xsl:value-of select="año"/>
                    </p>

                    <p>
                        <xsl:value-of select="descripcion"/>
                    </p>

                </article>

            </xsl:for-each>

        </div>

    </xsl:template>

</xsl:stylesheet>
