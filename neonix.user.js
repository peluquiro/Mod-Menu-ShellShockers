// ==UserScript==
// @name         Neonix
// @namespace    http://tampermonkey.net/
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAA7SElEQVR42tW9eZxlZ1Xv/V3r2cMZq+pUjwlJyEAn0J0JAgSZEmIEIiBwFRlERURU1Pd1uL5OvCZ4Pw6gwgUvV1FRFBxQQS4CIqBJQCCMIQnpTJAQ0um5q7qrzrj3fp71/vHsU0NPGUj8fN6Tz/mcU1Wdc/Ze61m/Na8lPOoPk6uvRo7+7c6dCC+D/beu/u28U5HFXvx5eU983bYNlvbF98OF1X972unHftOu++Jrax6b/m5mC3bXXdA9Jf6ut4h9BejsXv03m3di27ev/jx9vOlNGIg9mtSRR5X0ZnLNNeu/42jC909Fzp4SvYNsIxJ8fgHhdBgs1sRfQtgSP2OydOLrzmdqQu6DVv2+3ccWaqbs24J1+6vMuONBMULC/+8YcPXVpsec+h3IlPDT0768B5me8vk2MlhEpsSeLCHdRvz3k0F8nZ+HyfD41523sAWABcjbkZDL4/iaj7DWDNbuYbvui1KybwnrnoL1FrGvfAU6tZQcjxGPljTIfwXk7NyJ7N9+LOG3zMTf5QU6XEImzfhzt4FMBkh7SvwMKUfxOTOz+rnFOP49a6wSa2kJ0mb8OW1ieYENWlg+wQ4eioxZYUYtGWsZMZWIzTuw7beuZ8I112AijywT5NEm/nWgAP09yNlXxr9t7SB7b0N7nXjaJ8140qdEnxK8mSLFGKkypAuUY6RMT37NaY7Rh3EDSwosa2CjFpYWGIehUkLexpbHq4xY7GNrJeLuRWyqIy6H8GhKgjyaeD8l/tGnfu2J7zaQSY4kFbpC9AxpjpGhR/MUqSZIniJVgVQJ4guk2Vz//aMRuAxLUowRJBnmlZCW2KTExg2spYRRiU0lo3KE5TGWz2CtETbJCFMdsU4ajoKkR1IS5NE4+esg50XI4t3I1g6S3IYOOshiiXYbSDtHlg6i5WbELaBVhjiPuoA6Q6sEyRwyMdQ7JC0R75C0Qny5/tpdipUJxji+D0pwVXxNKswLwSuh5QijWjKqhDCTEAaTKBG9lNDuY9UTCFPLaf+tUQIeLSbIo0r8U5Fvj9EtM1HBHrgXnTSRzKPtBtL3qPNoM4un3cY410Q1oIXFV83jq3eIjtHgkETj53u/+r3OYVXANMGcx4IQghLCJL5m9c9JhUkDH4aESgnjBtbqx/eFI6yThhqSVphwlF54JOBIHi3ib96BroOcJpIVaDtHlio0qdBhQGc9uuxwLqCmOA2oFTjN1vxc4cTQ0EBkgppDgiKuZoA6rCzBZQTvsUQIpoRQEkwIpHgrCAS85PgwJuRKEI8fNvFTaOo4whSWeilhkhFmtmB7+6t64ZFmwnfEgLWm5smIP4WcxKPTU5+00DDCmcPZBKc56j2JKS4TnFU4Exy6+l4TVAz1UTqEZPVaNGAmBF+/YnhJ8GnAV4bH8BLis2pRiUVGtBv4ocdLG+8HhKOZsNjHlhPCyeDoO/ETkkfKzj+a+N0KzYtVvPfLuOUOmoAaaFrhikhCRxNXeRIHCYYzRxISkhBINJAQJSTBUAIOQyVFQlg9QJUQ1DAFbxBUqcTjvVKFQOWUSh1VaXg3xnmlEsEXFZIFRBaRYRPvNeqZzBMWgV6HQB9d3kPYvAPdfyth/3ZkO6sMMDN5uPogebjQczxr56iTL4slmnnUL6NJB00C2lJcGUhG4LyQuIoExTlINSWpSlIrSdWRoKTmSUVI0MgQiJJgAcUiA0QwDBMhAN4Mj1IGowpGhVIKlMEoxVNpSmkeZw1KqZCxoEmOZCUSPD5pATPAEqxjQmeVCdeBTk3UaP0ZDweK3HeM+zuQwQHkvBchB3ZGhTuFncyjyQwaKpwUODWSoiANkDhH6kqyJCENFbkk5Bi5QAOlGYyWGE1VWgItEdoILYU2Rtvi71oiNE1oSqCJkAM5RiZCFiQyT8BZRaKKeo2K3HlEHWKKEBBVJE1hMkHUgy8R1wUZw8Cg14TGGBYOwTlXwqE7YbgDNh2IdLj8cuT6699kj7oOWIf7dWhhaue3BugxxO/jkoAGh0szktKTFBPSJCURSEVIgydDyQRyEzKFPEAukSE5QmZGRvz3iUEigoYQJU8EY4r7RgWUCIUYhcHEYKLCxAcKhYkJE/EULmNiBaU6Cq9UBqUEfDahKh1VpQTt4KulaCFNFfOwTZj6Cccq5YemDx4SBNXO1iru34r0j0P8bgPxriZ+rWxFSEuPCxVZIycBUgtkPpCrkAcjV6EhQm5G0xkNoBGEBpCLxJMNpERdoVpDn4BZIEyhx4xCjEkQJghjYIwxFmGMkJgnsQQnAQ0pGjxiHjVDzCjJwVpYsgRVH5IZyD22OEZ79b0v9gh9gFthrT6I8PzgoeghQtA1ejTun3YGurWDtEGPCNoS1C/jkgSVAhd8JL4pTiDFyDCyqiawczQ8NNXRDhFeOgG6Al0TZgRmxJhFmDVhBpiFMEuwGQgzYF3DOkAbsZaINAQaCLlAhpGKkRo4UxTDqcZrrwkuoojJKhyEAM4jJpgL4Bz4PtJoY+MGbDwErcdA6mBwAPsWyJk1Ex4qFOlDOf1roWfq5S7XcZ0D96JLBZr4qHDdGtiZEj94MlMylIYIDVOaFmir0pFAV40ZhDmFHrBBjI0BNhtsNgtbsLAVX50Ceoo4PUVTt9Xlbqumbqs6PQV0K8FvNcIWgy1mbBLYaLBBlJ4GeigzBLoidFHaajTxNBRyUzLJIyyaxmsPDheGuKQT722pQA8EdO9t6HIn6r61NDmekfIIScDq6b/1ANo/FanuQbdUSMehfUU3Ca7v0VJwieKKghSNWD8lvkKOpyHQVGgbtAU6AWZEmDFjTmDOYE6EOYEehB7Q00TnJdWeeXrV4ECvWNrTmxy+rxeK8SzBui5vtjTTJkGamM+BXJAMSAQSU1QCzgQVQ4SogM2BCFh07EwAre3ZqoK0hQ0DlB5OaWFH/KpSXh7AvhTKu+HhSIE8VMW71uTc2kEm9+GmStdSnGujNsCpkCaepIA0dWS1om3gaZijqfXpx2gHoSvQEehaNABngC4Wuph1NHUdoDU+eE+rf9/nG8P9t6TlYJ9aNcSCRzRFszbZzOlV5zGXTjqnP2OYdjqDUNE3H/qiumywjLEELAksmdA3Y1mgL8LAYCjCCGMcYJIIk9JTZA1KoCwKKmnjNeCdxy+PsdM246sOYW9/1UlbGz19MAr5ISnhnTsRttcxnj3IaRW6GJBuD/HLaPAxxJA63AhcpSRSkQKpQl7VinYKPcHoqtIRWyH6LMZsjfMzIjorKZ3xwW+1F2/7QGOw+8uJnywjqqAJIgoI5guq4YiyvzcZ7v5ysnjHh1pz217Qndt21UBTtxxK3xR1uUEmQmIWQxsarXcxi+EMqzAVTA3DEUSwymMG1nJYWWHVEKig28UfGKNugC0vRZqsza49YlbQWstn/3akvwdZ3IFsGSCDApmUSMuj0kHDMFo8hZAkQhJcJL6nts9r4mugbdARoYtnFonYbzCHMCfm5yRxc6EMnUM3fbB5+PYPZr5YQl0DzdqA1cJe368IIiniMgDK/h7Z/5V3Nfq7bsg2P/mn88b8Yxq+8DniMjMSkehNB4tQZIJZwIJAEEwMo8TEYYknGFhhmJVYEqAfsJ7HlpewXopumSEsthF2Yzt3IFOz9MF4yO7BYv/OnchgE3LBq5C5Em2D7l/GZR4tBGdNNBnhCiO1+hkgJZAnCbkIDTFaGB1xdDBmRZixSPh5gXkRNhCqjZomG4ojB7p7Pvfm1tI3Pp6KgCSNGjFPdj8GGKIJ4jKKpV3S3/X5NGmdmjbmT0+D905QmX6KgNX+tNXYbwbmjBAUUyVUYOYjM0yxpMJkAxYUa7jaKmrB/R04x+Dbd8NwJ2zaBNdd98C6QB+s5TON9SzejSzti6FlgCTUwbUKNReDayguSUjMkzklC0YejKYpTRFaYnQUuhKYlah05xE2WKg2aZpsGB+4u7Prujc2h3tvdJq1QRxYeADir7twsICmLarxYdnz2d9rHPnGtZ0kd/OI3whsEGEeYc4CswpdNdoitNRootEqqh3BNElIpoFC14z3mlTRKpo0Ii227Fut6JjSqr4W+Q4kYP3pnypeFnF9reM8WXRmdBLjNYmSSEIqRiYVDRJyAi2UFkbXjG59+mcD9JCaGFZtclnSG9x/U3P3Z3674ceLqkmzJvzDjFgREHEYgf79X0ySxlZpbTor9d6riAYjetACIQhh+t6UoBpD2SFgwWPOsEqwxEVJmVpFyREoMtjSw6ZScGh5VQoufwAp0AcVcHtZLB+hLhkZ1tUK09Nv07Cy1lFNT1IJqaSkeBoIDSHGdBQ6RGtnFkJPjJ6FaqNLk7nBntsaez775kYoByIu/46IH008QQRUEywE9n7xj/L+rpvzJHVzFqqNAj2MngVmMWbE6OBqKQg0gpGnafQLfEKSCa70JDbGuWlYPUTP/2gp4GUnDl4+KAasDbjtvxW5pE6mz7djLredI2UemZAniGlkQJKQlJCaJ/N1TMeMZgi0LNBB6IoygzGH6JwR5jVJeuPFvfneG96Wh2oo4rLvmPjHiHqSYaGQ+z/3B/n48N5Mk2TOgp9HmDVlVqWWzkA7QMuMpkAeSnIgdYHEBxIrcEFjAqnKIg0meaTJcCGmXs87dbX8ZoqID9sT3rljNd4zxf5uI2a1XJ00nyZVvI8XKULqApkTMoSGKM2ViKbRtRBDC4TQE9V5Pxmne294a17196q4xiNO/CkgJWkTPzqke274n5kvq1TU9bDQw5i1GO7oWvRHWqZRCmrPPRMhdUnUA6Y4Z/H+nUfbw4gIvU6k0VQKpt7x0cUKD8iAdcr3OKd/MohlI0lAR3UqkXgqEg3R8zUlI0T4sUBLhbbFG+xSe7xg8wjZga/+WT4+cKuTtAXmTw4r8vCTeGaBNO8y2ve1ZOHW96cxBG49oTaFLTqEGG0xmkTLLbcQg4DekyQ1E6ZS0MxibnsyQIa1FCzviYd2rRScCIbcg1G+7gw0LKL9PbhWF5UmTia4ZoKWSmIFaeai2emJMX0Tmi4q3g4wgzArMEc0OTfUSre79K3PpYdueV+u6YkVrojgnMPMKIoS59wDMklVERHsOPKvScZ44U7X3LDDZ7NbkuA9oKVAZUJF/ZT46lXwhPifpPhQEMRhLhASsMpDK8f6I6zXhM1nYdNA3YoyPkF44qQQtH975ORyffrZEksEy1EslhoF1CZ13lZi1FNY9Xx9FOGmQAujTYxyzhhhVlzSLfpH3MGb/jo/UUQkEl4pipLDh49gZpz52NNOaoyKCGVZMhgMGQyHqGp0edf6CqKEaiQHvvZXeSgqFXUzYmHWYuS1S6BDrQemMCRJNCqOloJRrQv6PkLzsBmDk9NitPXK+MFA0FF26yXANmKR7GQpVq5Nsc9ZLBuRDPVhFf8DK4mUhkZRbhl0zOiahBlgVpRkYec/pOXSLo0Wjx2HkBVHjixz6imbef2Pv5I//+Pf471/8VaedPEOhsMRzq2/fOccS0vLXH7Zd/GHb/4NnnTRDvr9AePxZL3UWECTJuODO93iXR9JNCE1sVkRuggdVrNwTXMxeGiBLAQS50iswlmxqgsaSSwoa+eRRr1OVMaXXLK++vt4MJQcz5e8Zk3cZ7GHtPYhfinGfPoFahmSlWioFVLwJGkgkYTEAqmTiP8mNIPQkjriadAhMKOpNof7bndLd38qi9DjjyF+5T0bNszxw696KS+46gq6nfbK39/w+lfz5a/cTAi2AjOqynA44txzz+bX/vtPMTs7w2XPupR//4/P8u6/+gd23nYX7XZrBcrAUE05cue/ZN3HPttnrflWCGFGRAcCQ2BoMCQwUmUchMwqsqqidDmlGqo+1izZMlo4QtVHu11suIhM9iHDXh2e2Ils345N3e8H0AER/w9cjuxL0eQwesY8ulig8+2Y0HAOzQRnngQhcUoWpMZ+T9OUNkJbY4h5lhjj6YmwAWwDSHbgS/87nxy5V2P8xo46yUq/P+DK5zyDn/3pHyHPMryPnnAIxubNG1hYPMwXv3wTzWaDWKTlyfOMt//Bb/KYU7dSVRXOOc4++wxeeNUVdNotdt7+DaqqWonCoQl+vCgYdE57UjAfVNDCoAQKEUoRSgtRHzhHZYa3Cp8QHbUyJWRpjB0VGebHmGzExodiaHFfCr1LsE0Hju+U6Ymcr6n1s21bhJ9NwNJBtMgQXUbHAR3XEmAlLoQY+ZSEVENtAUEjxPhP26Bjwc9oovlwz01uuO+mRJNocopITFPVWG0GLknYtXsv3gfMDOd0Bc/NjNe95uWc9djTqaoKERiNxvzSz7+Oc7edha+BOjIm0Gjk/NiPvozzzj2L8XhSR1HjF6nL6d97XTpZ3K3iXMMIXaCtQssCLYOmKLkZmQUyNRJ1JCa40qIOrFwsGnZ1xd9kCTnt9Gg5Pqxo6PHgxzLUcqQzRiYJYpOV8hBnCYlWJD6J9n9w5AQaBk2VqAPE6JhI2ww58s1PpMFPcFkHFWMyKZlMJiRJQqORo6qkiePgoUUmkwmtVhOzCDdTM3R+fo4//5PfY2mpTwiBynu2P/5xNbNWBXvKsF337+WOO+8mzzNsxdoy0IRqvChHvvGxdPNTXhcsWAehHYy2KH2DBkbDjFy1DjK6WGmRBZzP0TDB5Rl+6GJld9fFPofJIDaf7L91fR3RA1tBdehheU+0aydNhHloprGGc63ypa5iC0qCJzUhE7+ihJvUFpAF39FUs/GBO91gz5cTlzYpi4LDh5fZuLHH8593GdufsI2yLDl8eAkR5ciRJZaXB5jZio42iASvPJs3beBx5zyWc7edxfbHP44QwjF+wvR3X7/1DhYWDpOmyXp9b4ZoRv/+G9JqsCSqriEWOggtoIXE/LIqmUl0yDTEGiWrYulkYTEF2xhHC3GtTzDtAtq5cyoN6xVxcnQQ8Zpravg5FfJtMLkPWSyhPURGBZL76H5Xhroymp8JuGCx0gEjC6xUODQs0Kpvpo2hR+75j8SqIZ6cXm+Wn/3pH+F7n/8c5nuzhBC4deddfOzfruWT//6f7Lp/L//x6c/zype9iBACPsSMuqiixzk6Wv8yhLDyfsqQG2/aeQInzhCXUg32S3/X55O5xz/P8NYWaAFNoInRqO8p5jcqUgEndamkBnQKQ80UcQ5ZrGHotj0IDYyXxQqKk0LQOpf5EmB/7M3q9pCJQyoQLRENaJIglDEEHSART2qQmpFpbQWhNMVomvm2OpcXyws63P2lNJgyO9fh7/7q7czNzawj2gXnn8cF55/Hq1/5Ev76fR/kd9/yv5mb6XLV8y6fnmm+dtM3+cqNd3H//fuZFBO63SbnnLWVJz1xG+ecfRaqusYBi7e0d+9+ghmy5hankFZnEThyz3+kM2d9d4UmUXJr4kskfoaRBSVRITEXTVESXNpGJh5t1L0NGpBNZdSd27bBGffBHTUMXX01Egt6T6ADVvD/bqQ1qJ2vRcRSpFEiaQPpl2gWUFK0KnGmJBIzTSmQGeQouVg0RQWaONxw95dcNTwgmjQYjye8/Z1/yfe/5CrO33Huijk5hZvHnLqVX/t/3sBoPOYtb/tTnvXMp3Dd9Tfznvd9kNHwNjZvPkRvviQEx7fuTfnXf2uy3N/A9sefy2tf83yuuOzpNWM94Pip17+aW75+B5OiIMsyqqqiKErKsiTPM5IkZ7Jwlxvt/7prn35xEkrfFnFNiYZEA8gJZOJIvZG4EEsqxdBQRBuiKpAqIOKRcQMpjjJHHyAUYXL55ciBAzH80N6MbNmHLnp0Uw/BcAU4qXCSkDirKx2EPFFyiYRu11AzI7GGZw6hB8yDpIdu+ZusWN6t6jK8r7jp5tv4+CeuR53ypIt3rAsjVFX0DeZ7c3zwQx/j3z71BXbe/gF+5NWf5Zd+4T5e/v0LPO/Kwzz/ew7z/S9Z4L+99CAXXbDIN+/ewx//6Ve5665v87RLd9Bqtqgqz5bNGznrzNP56MevZTQakSQpW7ds4sILn0BRlCz3h6iViMvpnPZUb8FMRIcGY4Fx/ToRpRBPKY4SYu1pSPBpiVfDkpwwVoxhNEfVsDLD1oYl1pqiydH4z8ugv4g0O8igg1DGrsSiQPIGMi5Rs5iEceNoBYWY6E6ckZiSEQui8oh+oalO0/HiLh0fustpkqMSOyp6c7P4EPjDt/0ZRw4v8fM/91rMYolIkkSH6YLzz+Pss86lP/gaf//enQgFHmVcCaBEWDc63QmXP2svlz9rPzd8aStvvKbPD/3oLv78T36dU7aeQuU9lz3rUt725jeysHiEHdu3ceopm+l02nziU5/hV974FrqtjOH+m105XNak0c0IoQnasBqCTMjwsXDYBxKtcNKIeqDIUPVImCAzKbhG1ANMENoxLLF5xRJarZ7T4+H/NPyw0rGYxdhPNUHSJOoAiY6kZg41cKokoY4DIRGGDHIsNMWhowNf11AcEe+h3x8wGAypvMc5ZePGHv/wgY+xb//BFbMxwkc0KZ926cUcPjxi995YBeEINJKSRlKRu0DuPA7PJCSMvfK0p+zhn/7uG3S6N/OTP/NmlvtLOFW8D1z27Et56Yufy7nbzqLTaROCcdmzL+XcbWcyLjxhdFDHC3epOFzAGhLLIldqU62u0nYSfSBqSyh1sXctrxsLp7TsdaI1ySWrSZq1uZYVCLr88mtkWnS1sYsMx2jikaCoKZoOcGWFo4FLJOJ9WZEHJU+ERqhoqYsBtzXRzx7QA8mP3PbP6cLu290VVzybn/jxV3Dw0AILC0cYDIYcPrLMEy/ezn978fNJErdGQcZru/jCc8nzrbzjnQV79y3SasNHP34Gf/23Z/LBDz2GG760gRAcjzt7mVQDozKl25rwvOcOeN/fF9x995grr3gaEHVMCGF9iDpNWVrq87kbvkqeGK6xwdqnXhzMB48wFGQ4rTG1WGM6EaPAUYpRVeBDiU8dPlSEMosFmA0XIWjzWdh9S9ja4q0pDCXHs03rYluGTcQWkaJCO3PQrqByUeNntRQ4H6OhOJwZCRYloFbGmaim1XBJJoe/6QLKfG+G5135LJ773c/kW/fez9333Mtyf8Czn3kpzWZjxeFaa0I2m01e88Mv5gVXPYe/et9H+aVf/jh79o5RhUYjoSgCH/3YKTzj6afym2/8Ols2ThhVGTOdPm/+nT382I//B9//kst58iUX4UNY56hNlf+zn/lU3vPeD+DLEZNDd7lQISpJCiFCD3WkV0nER08Yj6uoLUJBvCIBpDFGJj5WyQyXoiK+BLjjRI7Y1GJbdRbWPOZhZgbKCVI5pBiiiUOCRzQhpmIEp7FkPEFjfCiGpX0uiiv7e6QaLWqeN7h1552UZQnAWWeexnc/5xm85EXPZb43e8KEi5nhfWDTxhn++8+/kne+/U2cemrCli0po/FBOp2CDfOe//zsJv6vX7yEQ4tNMueZVCmXXHSIZz9rP+9+z8fjDR/n80WEbY87k61bN1F5oxrs1mp4SFASIJOa+GbR2kNwSLSAJEEloKVFGMoLhE783Gl3//RQr6NxHXU+YT5guFCHn4cR0/ICqUokJEioELFY1h1iy5GzgDNq4sdq5LSu59dy+X715Yi80eCb93yb+3fvQ0QoihLvA977YxInIYRYkrBiGcXrvvfb9/O2d/w5r/3RV/KPf/NOXvejP0iaZBw81KfXG3Pbzln+8O3nomKEuuLqxS9e5Nbb7uTw4cMrEDT93qnD9rY/+gt27dpN3mhSTZakXN6t4nB1OXxaF3QlVjNAiIdPazrkQDGM9Cwn0SFjHqbzLY4XdV5hwIoCXlP9cLyHL+IXJYqYiwUHYqiASiz5drV4RmmIjJBysF+sFv3xaMxf/80HCSGQZWmskBVZc9L9SnhZNfajVlUFwG23f4Nf+Y3f47uveCYv/4EXcuc9Bzn/4qfxh2+5mlf84AsxS+l0hnzyk5u4/a55mmmJD47zdwxR3c+efYsrn+uc4pzjW9++n5/7hWt4z3v/KYaqEawqKAf7YvEuFolPDTt1VV0FLhCJX1mUABpQJbGhHGL0YLK0GpI4tlriKEds/60Ip8ZRMU84HXbtjyZo1UIyhbRAyoAqiCVI8KhIPAViODTCkVhkAkJCgGJplyIxMtlut/jwRz7Ft+/bzU+97lU8+ZILj0mqANx5xzfZv/cAT7/saSuRzT//y7/ndT/2Cq684hn8zQc+zfs/9DkAznvcabzl6jfw9EufxO/+wTtZWoI3//5G3vHWJWY6FVs2VXTaxjv/+G9otZS9+w5y/o7HU5Yl111/A4uHjzA3O4P3fkUxl8u7NdaNWrpy8kN98msJUIkIkGYgAfEj1IO0iXMsmtlxsoy1R1wfekuOl6XZtg0G99VcmwMKqCar8Bxq89vpSumNBEGFldJvJYREnNNQllIs71YRt2KFtFpNbvzarfzsL1zDM5/+ZF5w1RU89ckXcvDQYa779Of53Ge/zM5d9zN0cP6fvJdXvPIlfM8LrkBEueiCxzMpSj5zw23MzrRo5Bm333UfX/zqN9m6dSNPvuSJvO41P8A73/VPvPJHrueFV93GwUMNvnWvoz+4hQvPfwIv/b7nMRpP+OSnPsORpeUVWJqGJRAo+/uUALESuD5cNdRKDDuJNxRBzNe0aUBTwIbHEn6aqO8c5RGftDi320DW5qp8iSQ5ogaVoUGQROKFSEBEIxxZZIYC6suBhMkRieWFq/g+M9NlPJ7wLx/7FF/6ys3MzHQYjcaocyzcv4/Or76ajc+9lDv/+Tp+42/fzz999JMsHlnm4KFFNm3awClb5vnSjXfRaTfJ85SNG7p0GrC83OfMx57B7//OL3LzLS/hAx+6jnYr4x1vPYeLL3oC8725lft51cu/j5tuuY2//4d/4drrPx+hKUkRUarRglhABHVIcAR1omiIxaViAXEgZX0IrYqGSSWIa0MVjvIFxt9BeXoXmFDHBgMEjwRB0JhPUUVQ1ATBYh9wHYqvG3/Wmx5msLB4mC2bN/Jzb/gRnnfls9mzdz+dTpstWzbx6le8gf2tBpYnzLzye+Cq7+KW1/4uYeEI1/zOO/jRH3opP/6qK+jNddm1+wBXPPN8znnsZr59327G4wneB0TgwgvO5sILzj5GuU/1vapw0QVP4KILnsC113+e3/ytt2EhHJ03FLNIdOpqamomBJAEEI9Usdsy9ixPkKSLTRaQTSlUj3ifcAaU4MJKj1V9pfHn+NbUDAnVBAvlOh44p/zAS67iJ378FWzdsgmADRt6K3/fvKHHrm/cR+vKJ1MdPAyzHVoXbyNceyP33LuLX/9//4AnXvwEXvXyF/OG11xJkiTcedc9/Pab/xcv+b7n4ZyuWlHGuuTM1OqZBv5CiLHQ51z2XTz9aZ/mE//+GbqtHD85IqEYiObt2EUjiBhY7R9O+8tqCCaLSP1f1ym/WvJ31ECduvZbEBOBUCxJqEYyLTE5fGSJV7/iJfzyL75+JWU4DT94H0gSxwUXbefzX/pCXf3q4hH8vmdQ/efN5M7R7M1yy9fv5Jdu/B0ufcrFPPaMx3DPvffx2h97BZc94ylU3pOcpHbo6OxaUVSIBJ7y5Av5t099Ova9hpJgFWoIolATXB/hCUv6sP6vIhrHopiv1mWUba2hayscWb1qFeHQwuIKwZ3TlQiocw4R4fkvupL2Pfspv3IH0m1h/RF6/tkkb3gpVlT4I31ajZy5uVm+dstt/P37P0zRH5EWFaGuHXmgwq1d9+/l5q/fzmAwJMsSRITzt59Lp93G+6lWFRBsWjAmcuKSpOK/hAGj1bdl7NRBFMNDMIxQNz1IPC9HX3AIgSzPuP2Ob9a1OrrOAROJ/+bss87ge597GYfe8X6SSQV5ivWHJC/8LrLf+0n0u3YQ8pQwKWigbNy0gTuGy/zs+9/PT/zMr3PtJz4dkyzHce4APvqv1/LyV/8sP/kzv8GrXvPz/NMHP4aIcMrWzeR5VsPSikTH5o1oE2ES2SGCicZnrLZbk2TJsWr84PrvTgpBjTE2aMNyjXEurb/MYUmEz9jOo5gIJhDMCGIEi8gUECWKcGy2ytKU3Xv2cfsd3+TCCx5PqB20taWEZsYb/u/X8qUf+jn2/PZ76P2P11PIBJaG6IXnkF54NrbnEOw7DN7DXIfZUzYis21u/9Jt/Nwf/hlvLia84IXfsyJlU+euKEr+6n3/xGQyod1usXfvAX7rd/+IG2/ayWXPvjRWWRBw2Zy5rG0ETESDWc2I+lUdVnrMrSGzplgiq2onb2EHyhiRfEgScNdd0O5hBwAOr3IVoPJYVXNbNLbqGNPKyUh0EzyIt0BIGrOmSSNYffpUlUlR8u/XfhbnHGmarijGwXCEalSgvdkZ3vz2NzHz1W9y5Nf/hJY3tNfFRhMYjJGNc8jF56BPfjxy1il4BX/oCDPPfgpzv/wqPv6xa1cU79FSMBxNcC4BhCxLmZud4eOfuJ43Xv2H+BD7V1GHRNM5WAhBwSN4k3i4QhwOYmE6HqfGoNEIGEBSrEpEu8dDa9DonhJHO065mBQYg1UuU8C0e8RY01lSTysBvESE8uoadYrVoIaYZqPBdZ/+Av/nI5/kT9/9d/zG1X/AT/z0r/HSH/xJ3vu3/4xzjrKqOO+cM3nXe97K2buXuP81/4PJJ75IkqUk87O4PIuxgMrj1JF02yQbewxuvJXB+/6Nr379du7fs2+d0g0h1gj98KteQllVEQZrhrfbLfI8W1FgmmSGYCZUIlqFNYdMhaDE8Tji4jMVAiew9Xfdtzo49jgpyWvk8svr4ag7YsNxezPCEkqCNh1a1aUoPkVcwIUMp0KiFstQ8OQmdSUENMVoGdICOuLSRv/+G9Kqv0dFE7BY2TAcj/nkpz7DF758E9/45r3s33+Qoii54Ys3ct65Z3P2WWdQVZ4N83O84CXPIx+V3PO+j7Hvkzcw3n2AajTBjwvK5SHjXfsYfuk2hn/3STb8yxd47dOfzqHBAKfKxRduX6mSm0Lc+TvO4+KLtvO1m27j/t37aDTyVX0hse21tflC3z3j0tKCH4AeFok9xih9MQYYIxPG5pkYFB4q76iShKpy+DwnjJoEPyGOi5rFyrsjE9bmBJKYGqvDEf8IbF/lTj6DDQRraJw8mKVYETAXMO8xAqYQzOEFvBg+GJUIZSzW84WmLuTdx4TRnhud1DaqAU6F2dnuit06vf+yrPjN33ob7/mz3+esM0/He08jTfmJ1/8QP/jKF/O5627gK1+4kfv++Qv0fYU4ZabR4IyNG3nS0y/jqb/6VOZ6szz+idt52zvezQ+89CpareaKAhYRvPdc+pSLefe73syf/+X7+fBHPrk+DG6QtDfH+UNGiVCaUUmU7qp2uYJ5glOCJZirCFbVOqAVDRIWIO/FGXbT6MTmndhaGp9QCbfm65LZBViqoDOHMQSXYJVhmRBKIYjGcWAIlU1HxUApQoFZIUKV984JRznDmFHXe3JMXejaoJyIrjhMs90OV73oSq560ZUr9aBioMl6s7MsK5721CfyPd/9LH74tb/IL//i63naU594TMBvw/wcV1z2ND728WvrmlHF6jbXbPaxoe4TmEh9TyaUCJUaFYbHxeCtlIQyxZxgiWIlMCrrU70P2HicCtxrsDe9qWbAm67Brr4mVvDuX2u074vmT9rE0gqbCKH0WOZiJyGKt5KARMwPSmmBsp7TU4jp2AJFY8M277KOmS+Fk3S4qCqD4YgnXbyDM04/tbZcpCaarATNQg1jkWDHhhfSNMF7z+t+7OUcOHiI1/7kr/CCq57DC57/HJ7w+MfRbMTE0N/+w4e54Qs3kmYpTmvzxTwun7F87sxgFSXIxISiNvVLMSrv8SR4Z4RKCC5EmPFKmJRYDhaamMuwolbOvUVsPzCdNTclQ1IfM+Pq1ahobxHLT8cmcbipeYctF9EUzYRQeUw9IZEIP8GoVOLpF6EwYyISSznwjPO5M9vZ3FlhfODrTpKTd8JUZcnjzz17xWI5On3onFtX0i1rPCQ5qkfSzHjW05/CP37gY1x73ef592s/x4b5OfIsY/+Bg5SVp9NurZY+ihCqksamM0La3erNGAMTgYkZBXWltApViMOhfJbgq4pAPafUWDXbIQ4Qz7dgk/uOuVs7LgRt3oGxiNwFnEEcft1LsVBgicfGgmUpobI4BrLy+CSjCp5KrJ5UJUyAsYiOMD/UzM20H/NUP9p/s5OTN4ajznHRhdtXT/o6EzJKxP/8o7/gG3ffS7fTpiorfuD7v5dLn3LxUSWJkWHtTps0TWg2GgQzBoMhy8sD8jyn0ZB1Cfpp5V1ry8VeE8pQ+BHixgYTkZoJjtKgVKEqCkIaIhoktQSkEyxYlILFEjttM3bbXXCgAWfvwI4uTzyuDrjjXGzzgThTmTyaoj7a/CEfErwQAoQkwatQSRknVSH1SDCYYIxNGAluYBWj7hnPbBy+48NpmByWGEM81iqbmonzvdmVzNXaoFmSON79nvfzrnf/Ha1WAwyGoxHfuu9+3vvut9aVz7Yu6pmlMczgQ1ipnHZuNRi3/gIi/HROe1oZjUoZAiMCY4sHq7BAYVBpwOcZVWF4s9jonVRY6BKygOUNjCO1CXo6duBTxAmA21fx/+i6IFuxhK5bVcT5DLawEJUKfZiUkRGpEKwiiOEtoXRQilIEo6jHg42AIcIgBN/PZjYWM2deXoZqwkn1gAi/+sa38Ptv/VPu+sa3VuJESeL44pdv5k/+7G/ZtHGeTrtNu93ilK2bueuue/j3az+HmdX9AkKSJDinLCweWamyWxsFPRb/lODHtE95im/MnVYGHwYiOkQYiTJCGFuU7NJBGZSqMnxm+LSeyjupaTQqscGkHg5e7y3orPED1t5+svaXV1+9/ppmInZZ1Y56oGoTGkUMNRQFwWV4VSo83iwqX9FYOxNgJDC0wBB1y+bpzJ77wmz53s+k1eigiEuP28EsIiz3B7zv7z/E//nIJ3nyJRfwou+9km2PO5Pff+u7VoB+mj6sqmjVfPgjn+QFVz0HVWU0GnPL12/nP66/ges/fQNZlj7wnIl6tsTcuS8sTRlRWR9hIMZQlJEZYzEKUwrzlKp1t0xN/FwI1iUUGSGNSpnWDDZZ8xWrw17leMW50R+YWkK9RYy6w2OqB/zUH8gIkkUlRMCHqZlmlAaFwEhhaMZAlD7QMu+X8pn5xvz5L0/2ffEdeSy1OT5RksSt5Giv//QX+M/PfplOp81kUtDI83W4PYWt2++8m//1x3/FwUOL3HzL7dy3aw9FUdJqNeq+sJOFRx2h6DN7znOr5uZtYyvDsqhbBgYYw2CM1BgjTAgUIR66KknqCbwTQlFirbi3wFyI+N9L4yHO74sW0ANOzJqOoN+5A7l7Ed00RrsVmm9CbRFnKa7jcJOSJKRkWUk2URqiNKSi5ZR2ZcyoMBtHETBvsFGMTUbYLLAF1fk9//mW9vK91yeadR+wMdvVpua0hMROQsnl/gBByPOULMtW4kon+39iTL0gaW0Mp135e6O0tWHRQtgLuh9hv8BB4BDGYYTDGMsB+g6GlTBKhIlXJgHKbEw1SaNOlB5+coCwnBAONAhn9wjbb8WOnrqu68W/fvOPcclN95Qaw/bFzRNpExs14sycfEwYKcE5Kq2oLKEMGpVwHbgeYQwt0EdYEvSIwaII/U2X/NQ4n98WrBrGUTQnefg6s7W2ZvREj7nZGWZnO2RZtq7E5WTjPKZjcDZe9Joi724YmK8Ogy6JsIzFUWZWjzJTYSKBwkHpJZ5+MXwuhIYSqjlC2sTydqRZaz7SsLMb4x+Pxf8TBuOmWNVbxGa2xC0Ty+O49CAroqYPWk8jD3in0QewitKEiQUmJoyQGoKMZYQjInokeL+QtmcGW5/+S2PX3BisGsVw9YMYAfRAD+/9SlPfg5mlgkAoR/S2v7ycOesZw1D6w2hyGGEJY1kkxn3EGKGMQ6DwGiHIOarp/a+MyC8ijZbHkWYzW1Yx9njLgY7DgFXR2Lwjrnva24+z9PNR3DgxKrFxPYO/leELw3tHlVi0ghQmKGOFIcpAoG9SD8wzDou4xVBWC4350/unPuvXx0l7cwjl8EEx4RF71DOzQjGkt+Pl5aaLXjkIPhw23AJwJBqQLBv0TRnW0jwOwsTVus5VVBLwQaJZPq6wUYkN6o0ci/24PuvuxThd93g0fsCM2NoalqkUdByhpavLEaanwLvaE3bRDMUYh8AoxED2MsJSjaGHRZNDvqgWmpsf1z/tOb8zam4634eiv4LJjy7xYx7VQsX8hT9UbH7iDw8ssEjg0PT6VFgyYZnAQI1hgDGOscSof+k8VRHwSZtKc7xXQlJE2syeQmjV5ufR8POg8gFvWusP1DC0b0vcOJTPRCmoksjxqRRUJVVSUfmKykeMnGCMXe0HCPQFliyerEULLKomB0PhD2Yzm5Yf85zfGs6d99LSzGPVODJB5BEnPAihHOAaM7b1ab803nTRK/shsGCEgyK6ILBYn/4IQcoghKjPfKAQpTCj9EqVOKowIfgxwbv4HIyxA/tjAmbflriH5ri0PaknLMDVNWbtgDtuhc29uO6pNVoxryxRQhgiaQMvOVqU+NQoqwKtNE7QElD1OHOxZmjNqGAzI4i6ECrvNUmrLU99Xeicekl28Ja/zcaHbnPTwXv1ZGjg4Yznl3oiqxF1TUL3jGdXGy780Une2zIMhT8s4hYMXURYBBZFORKI80QRBuoYUjGxJLYnhUDplGri8Q3DW8C3coKDUGVY2xMWBliX1SVAK/gvDyonfGx+oLeIfft0rHsblm/CqoLg6zUipceroOqozCGpoR6UCg0Jag4lBqPFhGmpVqiT3R5xFRaKUFrRPv2J3ebm8xuL3/jXfOmbn0jKpfvULKAuA3Vr7sCOzw9Zc5dmWCixupyvsel8P/+EHyg7pz1pDAys9IdRd9hi0vUwcAQ4InBEjGWrh7kGY+ym8KPx9IeSqtXAm+BHAZMyPgsXYz95B8s3Y/tvPTr+f+wISznRwKZpxfR0RP3mHejaCelbZ9FDy/GkZ2XsmKlSEqvIUkemRm4VDaunpYQ4M65jLs6JtthFMyPG7PQ9wc+IuhlNaVeDYT7Y89Wk/+3PJKNDtzs/WhSry/AQjfnaNWMsrZ6UaOZj1ZRLSVqbQmvLhWHmsc8um5vPLyXRUajCMtiSiDuCsYRwZDpR14Qlre18EQYEBiqMSmOcOsZVoJCKQhOKLKEqx1TawruAXyzxa8fbT3fOXL665OG4W5eSE4SF7eqr10vB3YvYpjHWrbA8YINGVDpe49aJtIH4IZJmlAGk8ojG8sWVRFhtcpuxksipEEo1JmZMTN0IC0M/sY5mrc7MOc9sds9+ZlYc2Z+MD+5Mxoe+ocXhb2k1XpBQDsRCuXKGXNJEs7Yl7U2Wz53tmxvOC40N51ZJu1sCE6sYhNL3Rd0yxjLxlC/XBF82YVkC/RBhpx8CI3GMgzFxFmNAZpTeUTVy/LDAixK0H0MQeRNrH8DyJ0TPt7MbW3v6T6TSHrAybhqa6OzGujuw1gCbbxN27Ue6jfVQlHWQ0oOVde1kBlrEOIX4iCJqhADefIwjmVEGKDT2YA3NdEic69yi8C1UWvnM5kajtzmzx12eWoXz5Uj8ZFnxk2mCxzRro2kraJIHTagwyuCZhDKMMBuJuoGIGxgMROhDfNYzpAcKfRWGFQxDYLR2jrQQQ9DOUSlU0sf7ZixEmJsj7D0SJ+kuzGPDPrb/aOw/AfycEIKmdW7Tbr7phqQTbco4emh35UmSGo6yeoyZN3JNyENJ0zmawWgatBy0gtQTtYQ29XhLq1eYIDSMkGOhAZKJutQgUYdiqxs0gsUNGoRQhWClKBNBJoiOLdrxK9HZ6av5+KowNGUogVEQRklt8wei56uOwqBMHVVZUBVp3K7RC/jFHj6/F3Mb8fuWsDMahDvq0z9lwMlWXZ1EAlaV8VqL6LxL4NufxbbMxJnyi0DPIf0BmEPy6BVTlZCkUFQ1lxNMPEE0SgBK5WIOuRCYIEwwRqY0MZoSp6w0MBoqmhmaI6QWQhoHhJgzZHW+DRJTo6KV1kmTuqh7ItRbNKQOjwgjPCNx0ckSYySBMcpYPJMSJi5lIsVKgLFMHZUaXn1t9QR85Qj5GNv0WELVwYZt7I5bH/zpfwAJmPa0nnh0fXIbemATmtWLGxY17otpKa6sVhc3yCQOPyWL80RDvRtmOh4YoeHjVJIG9XgYiDMajHoTBmQmdZMcODMcsWJZrK7Kq2sRKqTeB1PvkBFZTRKh0Ulcebr4qsQdMy5mvsrpqa/KaPNPle50r8x0hP3JFO8Dnf4TTMxa/7juumu47rrIqDOJ6zr2pXF9R5UgG1vRZxeDdoChIj5Aw8U+ApNYLVAqiFuppTQRvCcmdDx4J1Qh4LXGWzEKFSYhMNGYYxgJjMwYIQxF6GP069dlEfoW7fdlg2VRlhCWFZZFWAb6KH3xEeu9MEQYOmEUjLEFJupijY8JhQ+UolR5RpWM8GVYv9RnFNYTv7eILddLfaablWLtz8mnpycPHDZZYxFNc8a3xnrHxR6BAbqpTThQlwj3PCwqDAO0JmCxhhJRTIXgEkIZYiWFAy9KqYEyQCbKxEIclKoSl/wgpCGQKnUfsuKIqWKp+/2lHkBmtX/hpV5+YYFKqWuUhEKqGK/yUKjVnm1J6RyF5ZS+osqEsnJUvqSyAo+jUoc/0UalfUvYGcUap+uYNYcP6Co+mMf63WHXHbWmtjVA59vIgfEqHE1XFprDtRwuTOcuKy7xJFUgCa6esFKSOkdSTZuhPalqPYExkEjsPXZ1t6JiaAB1Gk3+WglPC4U9gSBSzwCt8DhKCVR+GkiDkoTS+xhEJIvEp45pORcDbWlC5QJ+UQmthLCW+MdbcbgWeh7sttWHEHB58EyYNJDeYtwnMx1wHdzqgG+b4HLFVYHEJySpxIFPWjNFA0kwkqAkaqtd6eJi75m3uhHwqBibWJyGbj7WLHli0QCGD0Kl05IST+Ulrjd0SlXVkc2kHZPtanG/pHdxy2qrT3Dd9Zh/zKbVh7lf8iF0yKwJUdTcvg70jt3YeUfD0b3oYhOfeUwDph1sHDDnCS0IoUEYFgQF7wt8lqGWkPgyKlchQo1K3ZU4bX+VepGnxQ14Flv/8NQVj7WTF2KPgncxX1tZFaO2ZhGaVPAu1vNUPsFrEmP6VYkXHy0dmSPIgNCDUHXXb1h9pIj/ECXgWKvoeJIwXVeeh7g7+JgtqiH2FbsmOpA4dUozlHoQqhpqsuaVNetstR6PEI+DHiujcZuq1CXjiRBIYvWepPhQv0qoxw9n+KAECZHwXmNUs6Ux4juTEO6dYDNZDDE/GOI/1EXPDyPme+K98WtXl3eremd8vUd4kiPJwbhjrMiQ5PAaRoxx2qgXOBs6LnCJQzSLvystzqeo4r6CdbuEV7JhLkrblBGaxDavtK7kC1IT/KgFz1PCTzdtexdX2g7G2HTB86YDhIU1O+cfyQXPDzPofmIm9E+NoxqnW1XXbtKeSsMkizvkp4zI0ziHejqNcWJrtmiP6i3abs06cxe/O1Sr16AJxgSqBFOPuSRuQEqVUNarzTOJ73ONWayjCZ9OsBkl3NvG8jUrzhfmsbX7Ix+Jk/8dMuD4cDSNnB4PkqbSMFk6DiPGcSBUY4xovUt+ulN+ZZd8ghQBbdQN4zSO49T4SJDSYy7FXBVXT+XtWDo4KevywTymVaebtNMJVm0k5PVu+XwUvduFweqpnzpZjyTxv2MGHJcJazZrHy0Nw4U42HotI6bQVOZxwshaZpRpPaWlHoDRrsdHV0WcSFqVq9efpDHak2SRMJMSS/LY2TPJsLTExo3Y7TNuYK2EkBd1Dre9SvjWTI31W7BuP2a1Vk79UZDzcGHnEWXA0fmDk0nDcgfZsm8NI5biUNhuIw47nZ+P45HLHGEWmsNVhnSBsu48LNPjX3eax9JAgLSBLRN7tbJGTJinzVi1MGhh09MOsPbET3fIQwzBn+jUPxLEf8QYcCK9sFY3HK2kpxJx2ulxvuZaqYA47Kg9fZ/FibTTz2mmJ77uURmJlDZr4hZY3or1rdOTPiV6awZb7MUQ+8yWWMVwDNwc59Q/VFPzv4gBJ5GGnXGRwVQiptAEMJUKgPl2nLk8XKrnlS7FoeHjxurnrUyhmj/qixfWtFa1a4IdguX6fT4Tc9oAU8U6swW7C5hCzVfWVIKcmPDf+al/VBlwMmk4HiMuYXWc1/KeOGl2ad966YA4e23lg7ac5Kv3rZbRTFtEd90Xq9SmBcfTk340zJyM8I/kqV/7+P8AmAZZQRkse2YAAAAASUVORK5CYII=
// @version      3.31.1
// @description  Menú de mods para Shell Shockers (tecla H): UI, nombres, inventario, sonidos y más. ES/EN.
// @match        *://*.shellshock.io/*
// @match        *://*.geometry.monster/*
// @match        *://*.humanorganising.org/*
// @match        *://*.algebra.vip/*
// @match        *://*.mathdrills.info/*
// @match        *://*.geometry.report/*
// @match        *://*.mathlete.fun/*
// @match        *://*.mathlete.pro/*
// @match        *://*.biologyclass.club/*
// @match        *://*.yolk.life/*
// @match        *://*.yolk.rocks/*
// @match        *://*.violentegg.club/*
// @match        *://*.math.international/*
// @match        *://*.eggcombat.com/*
// @match        *://*.eggsarecool.com/*
// @match        *://*.violentegg.fun/*
// @match        *://*.geometry.pw/*
// @match        *://*.mathactivity.club/*
// @match        *://*.mathdrills.life/*
// @match        *://*.mathactivity.xyz/*
// @match        *://*.urbanegger.com/*
// @match        *://*.shellsocks.com/*
// @match        *://*.eggboy.club/*
// @match        *://*.yolk.quest/*
// @match        *://*.egghead.institute/*
// @match        *://*.eggfacts.fun/*
// @match        *://*.deadlyegg.com/*
// @match        *://*.egg.dance/*
// @match        *://*.eggisthenewblack.com/*
// @match        *://*.mathfun.rocks/*
// @match        *://*.overeasy.club/*
// @match        *://*.mathgames.world/*
// @match        *://*.hardshell.life/*
// @match        *://*.softboiled.club/*
// @match        *://*.algebra.best/*
// @match        *://*.scrambled.us/*
// @match        *://*.yolk.best/*
// @match        *://*.deathegg.world/*
// @match        *://*.zygote.cafe/*
// @match        *://*.scrambled.today/*
// @match        *://*.eggboy.xyz/*
// @match        *://*.yolk.tech/*
// @match        *://*.scrambled.world/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        unsafeWindow
// @connect      shellshockers.fandom.com
// @connect      static.wikia.nocookie.net
// @run-at       document-start
// @inject-into  page
// @require      https://cdn.jsdelivr.net/npm/modern-screenshot@4.7.0/dist/index.js
// ==/UserScript==
(function () {
  'use strict';
  const W = typeof unsafeWindow !== 'undefined' && unsafeWindow ? unsafeWindow : window;
  // ── Cambiar estampa: id de estampa -> imagen PNG (data URL). Se guarda aparte porque las imágenes pesan ──
  // ── Registros y avisos: se pueden apagar en Ajustes ──
  const LG_KEY = 'smm_logs_v1';
  const LG = (() => {
    const d = { recolor: true, hats: true, toasts: true, saver: true, chwHist: true, sndHist: true };
    try {
      const r = JSON.parse(localStorage.getItem(LG_KEY) || '{}');
      for (const k in d) if (typeof r[k] === 'boolean') d[k] = r[k];
    } catch (e) {}
    return d;
  })();
  LG.recolor = true; // MENSAJES DE RECOLOR: siempre activados
  LG.hats = false; // MENSAJES DE SOMBREROS: siempre desactivados
  const lgSave = () => {
    try {
      localStorage.setItem(LG_KEY, JSON.stringify(LG));
    } catch (e) {}
  };
  const lgWarn = (k, ...a) => {
    if (LG[k]) console.warn(...a);
  };
  const STP_KEY = 'smm_stampswap_v1';
  const idle = () => LG.saver && document.hidden;
  const STP = (() => {
    try {
      const o = JSON.parse(localStorage.getItem(STP_KEY) || '{}');
      return o && o.stamps && typeof o.stamps === 'object' ? o : { stamps: {} };
    } catch (e) {
      return { stamps: {} };
    }
  })();
  const stpSave = () => {
    try {
      localStorage.setItem(STP_KEY, JSON.stringify(STP));
      return true;
    } catch (e) {
      return false;
    }
  };
  const WORKER_PARTS = []; // código que se ejecuta dentro del worker del motor, antes que el juego
  (function installStampSwap() {
    if (!Object.keys(STP.stamps).length) return; // sin cambios activos no se toca nada del juego
    const patch = (stamps, root) => {
      const f = root.fetch.bind(root);
      root.fetch = function (r, o) {
        const u = typeof r === 'string' ? r : (r && r.url) || String(r);
        const m = /\/img\/stamps\/stamp-(\d+)\.webp/.exec(u);
        if (m && stamps[m[1]]) return f(stamps[m[1]], o);
        return f(r, o);
      };
    };
    try {
      patch(STP.stamps, W);
    } catch (e) {}
    WORKER_PARTS.push('(' + patch + ')(' + JSON.stringify(STP.stamps) + ',self);\n');
  })();
  // ── Recolor de armas: motor (se instala en la página y en el worker del juego) ──
  const RC_KEY = 'recolorArmas.v1';
  const RC = { v: 2, on: false, map: {} };
  try {
    const o = JSON.parse(localStorage.getItem(RC_KEY) || '{}');
    if (o.map && typeof o.map === 'object') RC.map = o.map;
    if (o.v === 2) RC.on = o.on === true; // lo guardado por versiones anteriores empieza apagado
  } catch (e) {}
  const rcStore = () => {
    try {
      localStorage.setItem(RC_KEY, JSON.stringify(RC));
    } catch (e) {}
  };
  let rcDb = null;
  function rcInstall(cfg, root) {
    const MODEL = /\/(?:items\/([A-Za-z0-9_]+)|models\/(gun_[A-Za-z0-9_]+))\.glb/;
    const clamp = (v) => Math.min(1, Math.max(0, v));
    const toLin = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));

    const channel = typeof BroadcastChannel === 'function' ? new BroadcastChannel('shellmod-recolor') : null;
    const toSrgb = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055);
    // Agrupa tonos casi iguales para que la lista de colores sea corta.
    const keyOf = (rgb) =>
      '#' +
      rgb
        .map((v) => Math.round(clamp(v) * 15) * 17)
        .map((v) => v.toString(16).padStart(2, '0'))
        .join('');

    function makeColor(name, seen) {
      return (r, g, b, linear) => {
        const key = keyOf(linear ? [r, g, b].map(toSrgb) : [r, g, b]);
        seen.set(key, (seen.get(key) || 0) + 1);
        const to = (cfg.map[name] || {})[key];
        if (!to) return [r, g, b];
        const n = parseInt(to.slice(1), 16);
        return [n >> 16, (n >> 8) & 255, n & 255].map((v) => (linear ? toLin(v / 255) : v / 255));
      };
    }

    function parse(bytes) {
      const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      if (dv.getUint32(0, true) !== 0x46546c67) throw new Error('no es GLB');
      const jsonLen = dv.getUint32(12, true);
      const json = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + jsonLen)));
      const at = 20 + jsonLen;
      const bin =
        at + 8 <= bytes.length ? bytes.slice(at + 8, at + 8 + dv.getUint32(at, true)) : new Uint8Array(0);
      return { json, bin };
    }

    function build(json, bin) {
      let text = new TextEncoder().encode(JSON.stringify(json));
      const jl = Math.ceil(text.length / 4) * 4,
        bl = Math.ceil(bin.length / 4) * 4;
      const out = new Uint8Array(12 + 8 + jl + (bl ? 8 + bl : 0));
      const dv = new DataView(out.buffer);
      [0x46546c67, 2, out.length, jl, 0x4e4f534a].forEach((v, i) => dv.setUint32(i * 4, v, true));
      out.fill(32, 20, 20 + jl);
      out.set(text, 20);
      if (bl) {
        dv.setUint32(20 + jl, bl, true);
        dv.setUint32(24 + jl, 0x004e4942, true);
        out.set(bin, 28 + jl);
      }
      return out;
    }

    function paintVertices(json, bin, color) {
      const done = new Set();
      const dv = new DataView(bin.buffer);
      const TYPES = { 5126: [4, 1], 5121: [1, 255], 5123: [2, 65535] };
      for (const mesh of json.meshes || [])
        for (const prim of mesh.primitives) {
          const id = prim.attributes.COLOR_0;
          if (id === undefined || done.has(id)) continue;
          const acc = json.accessors[id],
            view = json.bufferViews[acc.bufferView];
          const type = TYPES[acc.componentType];
          if (!view || !type || view.extensions) continue;
          const [size, max] = type;
          const stride = view.byteStride || size * (acc.type === 'VEC4' ? 4 : 3);
          const start = (view.byteOffset || 0) + (acc.byteOffset || 0);
          const get = (o) =>
            size === 4
              ? dv.getFloat32(o, true)
              : size === 2
                ? dv.getUint16(o, true) / max
                : dv.getUint8(o) / max;
          const set = (o, v) =>
            size === 4
              ? dv.setFloat32(o, v, true)
              : size === 2
                ? dv.setUint16(o, Math.round(v * max), true)
                : dv.setUint8(o, Math.round(v * max));
          for (let i = 0; i < acc.count; i++) {
            const o = start + i * stride;
            const c = color(get(o), get(o + size), get(o + 2 * size), true);
            c.forEach((v, k) => set(o + k * size, v));
          }
          done.add(id);
        }
      return done.size;
    }

    // Partes cuyo color viene solo del material (sin colores de vértice ni textura), y las luces.
    function paintMaterials(json, color) {
      const plain = new Set(),
        covered = new Set(),
        used = new Set();
      for (const mesh of json.meshes || [])
        for (const prim of mesh.primitives) {
          if (prim.material === undefined) continue;
          used.add(prim.material);
          (prim.attributes.COLOR_0 === undefined ? plain : covered).add(prim.material);
        }
      let count = 0;
      for (const i of used) {
        const m = json.materials[i];
        const pbr = m.pbrMetallicRoughness || (m.pbrMetallicRoughness = {});
        if (plain.has(i) && !covered.has(i) && !pbr.baseColorTexture) {
          const f = pbr.baseColorFactor || [1, 1, 1, 1];
          pbr.baseColorFactor = [...color(f[0], f[1], f[2], true), f[3]];
          count++;
        }
        const em = m.emissiveFactor;
        if (em && !m.emissiveTexture && em.some((v) => v > 0)) {
          m.emissiveFactor = color(em[0], em[1], em[2], true);
          count++;
        }
      }
      return count;
    }

    async function paintImages(json, bin, color) {
      let count = 0;
      if (typeof OffscreenCanvas !== 'function') return { bin, count };
      for (const img of json.images || []) {
        const view = json.bufferViews && json.bufferViews[img.bufferView];
        if (!view) continue;
        try {
          const from = view.byteOffset || 0;
          const bmp = await createImageBitmap(
            new Blob([bin.slice(from, from + view.byteLength)], { type: img.mimeType }),
            { premultiplyAlpha: 'none' },
          );
          const cv = new OffscreenCanvas(bmp.width, bmp.height);
          const ctx = cv.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(bmp, 0, 0);
          const data = ctx.getImageData(0, 0, cv.width, cv.height),
            p = data.data;
          for (let i = 0; i < p.length; i += 4) {
            const c = color(p[i] / 255, p[i + 1] / 255, p[i + 2] / 255, false);
            p[i] = c[0] * 255;
            p[i + 1] = c[1] * 255;
            p[i + 2] = c[2] * 255;
          }
          ctx.putImageData(data, 0, 0);
          const png = new Uint8Array(await (await cv.convertToBlob({ type: 'image/png' })).arrayBuffer());
          const offset = Math.ceil(bin.length / 4) * 4;
          const next = new Uint8Array(offset + png.length);
          next.set(bin);
          next.set(png, offset);
          bin = next;
          view.byteOffset = offset;
          view.byteLength = png.length;
          img.mimeType = 'image/png';
          json.buffers[0].byteLength = bin.length;
          count++;
        } catch (e) {
          cfg.log !== false && console.warn('[Recolor] textura', e);
        }
      }
      return { bin, count };
    }

    async function recolor(bytes, name) {
      const glb = parse(bytes),
        json = glb.json,
        seen = new Map(),
        color = makeColor(name, seen);
      const verts = paintVertices(json, glb.bin, color);
      const tex = await paintImages(json, glb.bin, color);
      const mats = paintMaterials(json, color);
      cfg.log !== false &&
        console.log('[Recolor]', name, {
          vertices: verts,
          texturas: tex.count,
          materiales: mats,
          extensiones: json.extensionsUsed || [],
        });
      if (channel)
        channel.postMessage({
          gun: name,
          colors: [...seen]
            .sort((a, b) => b[1] - a[1])
            .slice(0, 48)
            .map((c) => c[0]),
        });
      return build(json, tex.bin);
    }

    // Archivos guardados en el navegador; los leen tanto la página como el Worker.
    function db(op, key, value) {
      if (!self.indexedDB) return Promise.resolve(undefined);
      return new Promise((ok, fail) => {
        const open = indexedDB.open('shellmod-modelos', 1);
        open.onupgradeneeded = () => open.result.createObjectStore('m');
        open.onerror = () => fail(open.error);
        open.onsuccess = () => {
          const tx = open.result.transaction('m', op === 'get' ? 'readonly' : 'readwrite');
          const store = tx.objectStore('m');
          const req = op === 'put' ? store.put(value, key) : store[op](key);
          tx.oncomplete = () => {
            open.result.close();
            ok(req.result);
          };
          tx.onabort = () => {
            open.result.close();
            fail(tx.error);
          };
        };
      });
    }

    // Injerto: pone la forma de un modelo simple (un gorro) con la estructura del arma original.
    function adapt(origBytes, donorBytes) {
      const SIZE = { 5121: 1, 5123: 2, 5125: 4, 5126: 4 },
        N = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
      const CTOR = { 5121: Uint8Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
      const read = (glb, id) => {
        const a = glb.json.accessors[id],
          v = glb.json.bufferViews[a.bufferView];
        if (!v || v.extensions) throw new Error('modelo comprimido');
        const n = N[a.type],
          size = SIZE[a.componentType];
        const dv = new DataView(glb.bin.buffer),
          start = (v.byteOffset || 0) + (a.byteOffset || 0);
        const get = { 5121: 'getUint8', 5123: 'getUint16', 5125: 'getUint32', 5126: 'getFloat32' }[
          a.componentType
        ];
        return Array.from({ length: a.count }, (_, i) =>
          Array.from({ length: n }, (_, k) =>
            dv[get](start + i * (v.byteStride || n * size) + k * size, true),
          ),
        );
      };
      const orig = parse(origBytes),
        donor = parse(donorBytes);
      const to = orig.json.meshes[0].primitives[0],
        from = donor.json.meshes[0].primitives[0];
      if (to.attributes.JOINTS_0 === undefined || from.attributes.JOINTS_0 !== undefined) return donorBytes;

      // Los datos extra se copian del vértice más común del arma (su cuerpo principal).
      const extra = Object.keys(to.attributes).filter((k) => !['POSITION', 'NORMAL', 'COLOR_0'].includes(k));
      const columns = extra.map((k) => read(orig, to.attributes[k]));
      const tally = new Map();
      columns[0].forEach((_, i) => {
        const key = JSON.stringify(columns.map((c) => c[i]));
        tally.set(key, (tally.get(key) || 0) + 1);
      });
      const common = JSON.parse([...tally].sort((a, b) => b[1] - a[1])[0][0]);

      const pos = read(donor, from.attributes.POSITION),
        target = read(orig, to.attributes.POSITION);
      const box = (list) =>
        [0, 1, 2].map((k) =>
          list.reduce((m, p) => [Math.min(m[0], p[k]), Math.max(m[1], p[k])], [Infinity, -Infinity]),
        );
      const a = box(pos),
        b = box(target);
      const longest = (bx) => Math.max(...bx.map((m) => m[1] - m[0]));
      const scale = (0.75 * longest(b)) / longest(a);
      const moved = pos.map((p) =>
        p.map((v, k) => (v - (a[k][0] + a[k][1]) / 2) * scale + (b[k][0] + b[k][1]) / 2),
      );

      const json = {
        asset: orig.json.asset,
        scene: 0,
        scenes: orig.json.scenes,
        nodes: orig.json.nodes,
        meshes: [{ name: orig.json.meshes[0].name, primitives: [{ attributes: {}, mode: 4 }] }],
        accessors: [],
        bufferViews: [],
        buffers: [{ byteLength: 0 }],
      };
      const chunks = [];
      let length = 0;
      const add = (rows, type, componentType, normalized) => {
        const data = new Uint8Array(new CTOR[componentType](rows.flat()).buffer);
        json.bufferViews.push({ buffer: 0, byteOffset: length, byteLength: data.length });
        const acc = { bufferView: json.bufferViews.length - 1, componentType, count: rows.length, type };
        if (normalized) acc.normalized = true;
        chunks.push([length, data]);
        length += Math.ceil(data.length / 4) * 4;
        return json.accessors.push(acc) - 1;
      };
      const prim = json.meshes[0].primitives[0],
        at = prim.attributes;
      at.POSITION = add(moved, 'VEC3', 5126);
      const bounds = box(moved);
      json.accessors[at.POSITION].min = bounds.map((m) => m[0]);
      json.accessors[at.POSITION].max = bounds.map((m) => m[1]);
      at.NORMAL = add(
        from.attributes.NORMAL === undefined
          ? moved.map(() => [0, 1, 0])
          : read(donor, from.attributes.NORMAL),
        'VEC3',
        5126,
      );
      const colorTo = orig.json.accessors[to.attributes.COLOR_0];
      const maxOf = (t) => (t === 5126 ? 1 : t === 5121 ? 255 : 65535);
      let colors = moved.map(() => [1, 1, 1, 1]);
      if (from.attributes.COLOR_0 !== undefined) {
        const max = maxOf(donor.json.accessors[from.attributes.COLOR_0].componentType);
        colors = read(donor, from.attributes.COLOR_0).map((c) => [
          c[0] / max,
          c[1] / max,
          c[2] / max,
          c.length > 3 ? c[3] / max : 1,
        ]);
      }
      const max = maxOf(colorTo.componentType);
      at.COLOR_0 = add(
        colors.map((c) => c.map((v) => (max === 1 ? v : Math.round(v * max)))),
        'VEC4',
        colorTo.componentType,
        max !== 1,
      );
      extra.forEach((k, i) => {
        const acc = orig.json.accessors[to.attributes[k]];
        at[k] = add(
          moved.map(() => common[i]),
          acc.type,
          acc.componentType,
          acc.normalized,
        );
      });
      const index = from.indices === undefined ? moved.map((_, i) => [i]) : read(donor, from.indices);
      prim.indices = add(index, 'SCALAR', moved.length > 65535 ? 5125 : 5123);
      const bin = new Uint8Array(length);
      chunks.forEach(([offset, data]) => bin.set(data, offset));
      json.buffers[0].byteLength = length;
      return build(json, bin);
    }

    const original = root.fetch;
    root.fetch = async function (input, init) {
      const res = await original.call(this, input, init);
      const url = String((input && input.url) || input);
      const hit = MODEL.exec(url);
      if (!hit || !res.ok) return res;
      const name = hit[1] || hit[2];
      if (channel) channel.postMessage({ gun: name });
      const reply = (body) =>
        new Response(body, { status: 200, headers: { 'Content-Type': 'model/gltf-binary' } });
      let bytes, custom;
      try {
        bytes = new Uint8Array(await res.clone().arrayBuffer());
        db('put', 'orig:' + name, bytes).catch(() => {});
        custom = await db('get', 'swap:' + name).catch(() => undefined);
        if (custom) {
          bytes = new Uint8Array(custom);
          cfg.log !== false && console.log('[Recolor] modelo propio en', name);
        }
        if (cfg.on) return reply(await recolor(bytes, name));
      } catch (e) {
        cfg.log !== false && console.warn('[Recolor] no se pudo modificar', name, e);
      }
      return custom ? reply(bytes) : res;
    };
    db.adapt = adapt;
    return db;
  }
  (function installRecolor() {
    RC.log = LG.recolor;
    const payload = '(' + rcInstall.toString() + ')(' + JSON.stringify(RC) + ',self)';
    try {
      rcDb = (W.eval || eval)(payload);
    } catch (e) {
      lgWarn('recolor', '[recolor] parche en página falló, uso el directo', e);
      try {
        rcDb = rcInstall(RC, W);
      } catch (e2) {
        lgWarn('recolor', '[recolor]', e2);
      }
    }
    WORKER_PARTS.push(payload + ';\n');
  })();
  // ── Humo custom: parche del atlas de partículas (página + worker del motor) ──
  const HM_KEY = 'humoCustomCfg';
  const HM_DEF = {
    on: false,
    mode: 'tint',
    all: true,
    regions: [],
    color: [255, 60, 200],
    gain: 1.15,
    alphaMul: 1,
    image: null,
    imageId: 0,
    imageMode: 'replace',
    fill: [255, 140, 180],
    tintImage: false,
    zoom: 1,
  };
  const HM = (() => {
    try {
      return Object.assign({}, HM_DEF, JSON.parse(localStorage.getItem(HM_KEY) || '{}'));
    } catch (e) {
      return Object.assign({}, HM_DEF);
    }
  })();
  HM.log = LG.recolor;
  const hmChan = (() => {
    try {
      return new BroadcastChannel('humo-custom');
    } catch (e) {
      return null;
    }
  })();
  function hmInstall(C) {
    if (self.__atlasPatched) return;
    self.__atlasPatched = true;
    const say = (...a) => {
      if (C.log !== false) console.log(...a);
    };
    say('[humo-custom] parche de atlas activo en', typeof document === 'undefined' ? 'WORKER' : 'PÁGINA');
    const origFetch = self.fetch.bind(self);
    const cache = { id: -1, bmp: null };
    try {
      const bc = new BroadcastChannel('humo-custom');
      bc.onmessage = (e) => {
        if (e.data && typeof e.data === 'object') Object.assign(C, e.data);
      };
    } catch (e) {}
    async function getImage(C) {
      if (!C.image) return null;
      if (cache.id !== C.imageId || !cache.bmp) {
        const [head, b64] = C.image.split(',');
        const bin = atob(b64);
        const u8 = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
        cache.bmp = await createImageBitmap(new Blob([u8], { type: head.slice(5).split(';')[0] }));
        cache.id = C.imageId;
      }
      return cache.bmp;
    }
    // Caja de cada figura del atlas (grupos de píxeles visibles que se tocan)
    function findShapes(d, W, H) {
      const seen = new Uint8Array(W * H),
        stack = [],
        out = [];
      const visit = (p) => {
        if (!seen[p] && d[p * 4 + 3] > 8) {
          seen[p] = 1;
          stack.push(p);
        }
      };
      for (let start = 0; start < W * H; start++) {
        visit(start);
        if (!stack.length) continue;
        let x0 = W,
          y0 = H,
          x1 = 0,
          y1 = 0;
        while (stack.length) {
          const p = stack.pop(),
            x = p % W,
            y = (p - x) / W;
          x0 = Math.min(x0, x);
          y0 = Math.min(y0, y);
          x1 = Math.max(x1, x);
          y1 = Math.max(y1, y);
          if (x > 0) visit(p - 1);
          if (x < W - 1) visit(p + 1);
          if (y > 0) visit(p - W);
          if (y < H - 1) visit(p + W);
        }
        out.push([x0, y0, x1 - x0 + 1, y1 - y0 + 1]);
      }
      // une las cajas que se solapan (trozos sueltos de una misma figura)
      for (let i = 0; i < out.length; i++)
        for (let j = i + 1; j < out.length; j++) {
          const a = out[i],
            b = out[j];
          if (a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3]) {
            const x = Math.min(a[0], b[0]),
              y = Math.min(a[1], b[1]);
            out[i] = [x, y, Math.max(a[0] + a[2], b[0] + b[2]) - x, Math.max(a[1] + a[3], b[1] + b[3]) - y];
            out.splice(j, 1);
            j = i;
          }
        }
      return out;
    }
    async function modifyAtlas(res, C) {
      const bmp = await createImageBitmap(await res.blob(), { premultiplyAlpha: 'none' });
      const W = bmp.width,
        H = bmp.height;
      const cv = new OffscreenCanvas(W, H);
      const ctx = cv.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(bmp, 0, 0);
      const img = C.mode === 'image' ? await getImage(C) : null;
      let rects = C.regions || [];
      if (C.mode === 'tint' && C.all) rects = [[0, 0, W, H]];
      // sin regiones marcadas, la imagen reemplaza todas las figuras
      if (C.mode === 'image' && img && !rects.length) rects = findShapes(ctx.getImageData(0, 0, W, H).data, W, H);
      const [cr, cg, cb] = C.color;
      for (let [x, y, w, h] of rects) {
        x = Math.max(0, Math.min(W - 1, Math.round(x)));
        y = Math.max(0, Math.min(H - 1, Math.round(y)));
        w = Math.max(1, Math.min(W - x, Math.round(w)));
        h = Math.max(1, Math.min(H - y, Math.round(h)));
        const dst = ctx.getImageData(x, y, w, h);
        const d = dst.data;
        if (C.mode === 'image') {
          if (!img) continue;
          const tmp = new OffscreenCanvas(w, h);
          const tctx = tmp.getContext('2d', { willReadFrequently: true });
          if (C.imageMode === 'replace') {
            // centrada y sin deformar
            const k = Math.min(w / img.width, h / img.height),
              iw = img.width * k,
              ih = img.height * k;
            tctx.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih);
          } else tctx.drawImage(img, 0, 0, w, h);
          const s = tctx.getImageData(0, 0, w, h).data;
          for (let i = 0; i < d.length; i += 4) {
            let r = s[i],
              g = s[i + 1],
              b = s[i + 2];
            if (C.tintImage) {
              r = ((r * cr) / 255) * C.gain;
              g = ((g * cg) / 255) * C.gain;
              b = ((b * cb) / 255) * C.gain;
            }
            if (C.imageMode === 'replace') {
              // reemplazo total: color y transparencia salen solo de tu imagen
              d[i] = Math.min(255, r);
              d[i + 1] = Math.min(255, g);
              d[i + 2] = Math.min(255, b);
              d[i + 3] = s[i + 3];
            } else {
              const k = s[i + 3] / 255;
              d[i] = Math.min(255, r * k + d[i] * (1 - k));
              d[i + 1] = Math.min(255, g * k + d[i + 1] * (1 - k));
              d[i + 2] = Math.min(255, b * k + d[i + 2] * (1 - k));
            }
          }
        } else {
          for (let i = 0; i < d.length; i += 4) {
            const a = d[i + 3];
            if (!a) continue;
            const lum = (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114) / 255;
            d[i] = Math.min(255, lum * cr * C.gain);
            d[i + 1] = Math.min(255, lum * cg * C.gain);
            d[i + 2] = Math.min(255, lum * cb * C.gain);
          }
        }
        ctx.putImageData(dst, x, y);
      }
      const out = await cv.convertToBlob({ type: 'image/png' });
      return new Response(out, { status: 200, headers: { 'Content-Type': 'image/png' } });
    }
    self.__humoModify = modifyAtlas;
    // Resultado memoizado: se calcula una sola vez por configuración
    const memo = { key: '', promise: null };
    const keyOf = (C) =>
      JSON.stringify([
        C.mode,
        C.all,
        C.regions,
        C.color,
        C.gain,
        C.alphaMul,
        C.imageId,
        C.imageMode,
        C.tintImage,
        C.fill,
      ]);
    self.fetch = function (input, init) {
      const url = typeof input === 'string' ? input : (input && input.url) || '';
      if (!C.on || !/\/img\/particles\.webp(\?|$)/.test(url) || url.includes('humoRaw'))
        return origFetch(input, init);
      const fallback = (why) => {
        console.warn('[humo-custom] atlas original (sin modificar):', why);
        return origFetch(input, init);
      };
      const key = keyOf(C);
      if (memo.key !== key || !memo.promise) {
        memo.key = key;
        memo.promise = (async () => {
          const res = await origFetch(input, init);
          if (!res.ok) throw new Error('HTTP ' + res.status);
          const t0 = Date.now();
          const out = await modifyAtlas(res, C);
          const blob = await out.blob();
          say('[humo-custom] atlas modificado en', Date.now() - t0, 'ms');
          return blob;
        })();
        memo.promise.catch(() => {
          if (memo.key === key) memo.promise = null;
        });
      }
      const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 6000));
      return Promise.race([memo.promise, timeout]).then(
        (blob) => new Response(blob, { status: 200, headers: { 'Content-Type': 'image/png' } }),
        (e) => fallback(e && e.message),
      );
    };
  }
  (function installHumo() {
    const payload = '(' + hmInstall.toString() + ')(' + JSON.stringify(HM) + ');';
    try {
      (W.eval || eval)(payload);
    } catch (e) {
      lgWarn('recolor', '[humo] parche en página falló', e);
    }
    WORKER_PARTS.push(payload + '\n');
  })();
  // Qué armas/objetos ha cargado el motor y cuál se está equipando
  const RCS = {
    seen: new Map(),
    all: new Set(),
    swap: '',
    swaps: [],
    current: '',
    follow: false,
    msg: '',
    redraw() {},
  };
  const rcPick = (gun) => {
    RCS.current = gun;
    RCS.redraw();
  };
  // Nombre visible de cada arma, aprendido al hacer clic en la cuadrícula del inventario
  const RC_NAMES_KEY = 'smm_rcnames_v1';
  const rcNames = (() => {
    try {
      return JSON.parse(localStorage.getItem(RC_NAMES_KEY)) || {};
    } catch (e) {
      return {};
    }
  })();
  let rcClick = { name: '', ts: 0 };
  let hcSlot = 'a';
  const rcIcons = {};
  const rcApplied = JSON.parse(JSON.stringify(RC.map));
  function smmIconFor(mesh) {
    const key = String(mesh || '').toLowerCase();
    if (!key) return '';
    if (rcIcons[key]) return rcIcons[key];
    try {
      for (const cell of document.querySelectorAll('#equip_grid .grid-item')) {
        const item = infoGame(infoCellName(cell)),
          m = item && item.item_data && item.item_data.meshName;
        if (m && String(m).toLowerCase() === key) {
          const url = infoGrabIcon(cell);
          if (url) rcIcons[key] = url;
          break;
        }
      }
    } catch (e) {}
    return rcIcons[key] || '';
  }
  // Vista previa aproximada: repinta el icono del inventario con los colores elegidos
  function rcDrawPreview(cv, url, name, keys) {
    const img = new Image();
    img.onload = () => {
      cv.width = cv.height = 170;
      const cx = cv.getContext('2d', { willReadFrequently: true });
      cx.drawImage(img, 0, 0, 170, 170);
      const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
      const lum = (c) => c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11 + 1;
      const pal = keys.map((k) => {
        const from = rgb((rcApplied[name] || {})[k] || k),
          to = (RC.map[name] || {})[k];
        return { from, to: rgb(to || k), l: lum(from) };
      });
      if (!pal.length) return;
      const data = cx.getImageData(0, 0, cv.width, cv.height),
        d = data.data;
      for (let i = 0; i < d.length; i += 4) {
        if (!d[i + 3]) continue;
        const px = [d[i], d[i + 1], d[i + 2]],
          l = lum(px);
        let best = null,
          score = 1e9;
        // compara el tono sin contar la sombra
        for (const c of pal) {
          const f = l / c.l,
            dist =
              Math.abs(px[0] - c.from[0] * f) +
              Math.abs(px[1] - c.from[1] * f) +
              Math.abs(px[2] - c.from[2] * f) +
              Math.abs(l - c.l) * 0.3;
          if (dist < score) {
            score = dist;
            best = c;
          }
        }
        if (score < 110) for (let j = 0; j < 3; j++) d[i + j] = Math.min(255, (best.to[j] * l) / best.l);
      }
      cx.putImageData(data, 0, 0);
    };
    img.src = url;
  }
  window.addEventListener(
    'pointerdown',
    (e) => {
      const cell = e.target && e.target.closest && e.target.closest('#equip_grid .grid-item');
      if (!cell || e.target.closest('.smm-q')) return;
      const label = infoCellName(cell);
      if (!label) return;
      rcClick = { name: label, ts: Date.now() };
      const item = infoGame(label),
        data = item && item.item_data;
      try {
        let sty = '';
        try {
          sty = (infoCtx() || {}).type || '';
        } catch (err) {}
        if (
          item &&
          item.id != null &&
          exIsOpen('stamp') &&
          (/stamp/i.test(sty) || /stamp/i.test(String(item.item_type_name || '')))
        ) {
          STPN.id = String(item.id);
          STPN.msg = '';
          stampWin.render();
        }
      } catch (err) {}
      if (data && data.meshName) {
        const url = infoGrabIcon(cell);
        if (url) rcIcons[String(data.meshName).toLowerCase()] = url;
      }
      const mesh = (data && data.meshName) || Object.keys(rcNames).find((g) => rcNames[g] === label) || '';
      if (!mesh) {
        RCS.msg2 = label + ': ' + (item ? Object.keys(data || item).join(', ') : 'objeto no encontrado');
        RCS.current = '';
        RCS.redraw();
        return;
      }
      RCS.msg2 = '';
      const gun =
        [...RCS.seen.keys(), ...RCS.all].find((g) => g.toLowerCase() === String(mesh).toLowerCase()) || mesh;
      rcNames[gun] = label;
      try {
        localStorage.setItem(RC_NAMES_KEY, JSON.stringify(rcNames));
      } catch (err) {}
      rcPick(gun);
      try {
        if (swapWin.isOpen()) {
          RCS.all.add(gun);
          RCS.swap = gun;
          RCS.msg = '';
          swapWin.render();
        }
      } catch (err) {}
      let type = '';
      try {
        type = (infoCtx() || {}).type || '';
      } catch (err) {}
      if (hatWin.isOpen() && (/^hat_/i.test(mesh) || /^hat/i.test(type))) {
        HCD[hcSlot] = String(mesh);
        hcSlot = hcSlot === 'a' ? 'b' : 'a';
        hatWin.render();
      }
      try {
        stkClick(mesh, label);
      } catch (err) {}
    },
    true,
  );
  function rcEquipped(args, retry) {
    const gun = [...RCS.seen.keys()].find((g) => args.includes('"' + g + '"'));
    if (!gun) {
      if (retry) setTimeout(() => rcEquipped(args, retry - 1), 600);
      return;
    }
    if (rcClick.name && Date.now() - rcClick.ts < 3000) {
      rcNames[gun] = rcClick.name;
      rcClick.ts = 0;
      try {
        localStorage.setItem(RC_NAMES_KEY, JSON.stringify(rcNames));
      } catch (e) {}
    }
    rcPick(gun);
  }
  try {
    new BroadcastChannel('shellmod-recolor').onmessage = (e) => {
      RCS.all.add(e.data.gun);
      if (e.data.colors) {
        RCS.seen.set(e.data.gun, e.data.colors);
        if (!RCS.current) RCS.current = e.data.gun;
      }
      clearTimeout(RCS.timer);
      RCS.timer = setTimeout(() => RCS.redraw(), 200);
    };
  } catch (e) {}
  function rcWatchEquip(worker) {
    const send = worker.postMessage,
      last = {};
    worker.postMessage = function (msg) {
      try {
        if (Array.isArray(msg) && msg[0] === 'dollCall' && String(msg[1]).startsWith('set_')) {
          const args = JSON.stringify(msg.slice(2)).slice(0, 300);
          if (last[msg[1]] !== args) {
            last[msg[1]] = args;
            rcEquipped(args, 3);
            stkEquipped(args, 3);
          }
        }
      } catch (e) {}
      return send.apply(this, arguments);
    };
  }
  // ── Combinar sombreros: configuración y lista de sombreros detectados ──
  const HC_KEY = 'hatcombo_v2',
    HC_NAMES_KEY = 'hatcombo_names';
  const HC_DEF = { enabled: false, test: false, hook: true, a: '', b: '', ox: 0, oy: 0, oz: 0, scale: 1 };
  const hcLoad = () => {
    try {
      return Object.assign({}, HC_DEF, JSON.parse(localStorage.getItem(HC_KEY) || '{}'));
    } catch (e) {
      return Object.assign({}, HC_DEF);
    }
  };
  const hcSave = (c) => {
    try {
      localStorage.setItem(HC_KEY, JSON.stringify(c));
    } catch (e) {}
  };
  const hcNameOf = (x) => {
    x = String(x || '')
      .trim()
      .split('?')[0]
      .split('#')[0];
    x = x.substring(x.lastIndexOf('/') + 1).replace(/\.glb$/i, '');
    return /^[A-Za-z0-9_]+$/.test(x) ? x : '';
  };
  const hcIsUrl = (x) => /^https?:\/\//i.test(String(x || '').trim());
  const HC = hcLoad(),
    HC_A = hcNameOf(HC.a),
    HC_B = hcNameOf(HC.b);
  const HC_ACTIVE = !!(HC.enabled && HC_A && HC_B && HC_A !== HC_B),
    HC_HOOK = HC.hook !== false;
  const HC_NAMES = new Set(),
    HC_THUMBS = new Map(),
    HC_URLS = new Map();
  let hcOnList = () => {};
  let hcSaveT = 0;
  try {
    JSON.parse(localStorage.getItem(HC_NAMES_KEY) || '[]').forEach((n) => {
      if (/^hat_[A-Za-z0-9_]+$/.test(n)) HC_NAMES.add(n);
    });
  } catch (e) {}
  const hcSaveNames = () => {
    clearTimeout(hcSaveT);
    hcSaveT = setTimeout(() => {
      try {
        localStorage.setItem(HC_NAMES_KEY, JSON.stringify(Array.from(HC_NAMES)));
      } catch (e) {}
    }, 1000);
  };
  try {
    const chan = new BroadcastChannel('hatcombo');
    chan.onmessage = (e) => {
      const d = e.data || {};
      if (d.t === 'name' && /^hat_[A-Za-z0-9_]+$/.test(d.n)) {
        if (typeof d.u === 'string' && d.u) HC_URLS.set(d.n, d.u);
        if (!HC_NAMES.has(d.n)) {
          HC_NAMES.add(d.n);
          hcSaveNames();
          hcOnList();
        }
      } else if (d.t === 'thumb' && d.b && /^hat_[A-Za-z0-9_]+$/.test(d.n)) {
        const old = HC_THUMBS.get(d.n);
        if (old) URL.revokeObjectURL(old);
        HC_THUMBS.set(d.n, URL.createObjectURL(d.b));
        hcOnList();
      }
    };
  } catch (e) {}
  // Código que corre en el worker (y en la página): anuncia sombreros, captura miniaturas y fusiona dos modelos .glb
  function hcWorkerCode(COMBOS) {
    const realFetch = self.fetch.bind(self);
    const ITEM_RE = /items\/([A-Za-z0-9_]+)\.glb/;
    const IN_WORKER = typeof document === 'undefined';
    let ch = null;
    try {
      ch = new BroadcastChannel('hatcombo');
    } catch (e) {}
    const known = new Set();
    function announce(n, u) {
      if (!ch || known.has(n)) return;
      known.add(n);
      try {
        ch.postMessage({ t: 'name', n: n, u: u });
      } catch (e) {}
    }
    if (IN_WORKER && ch && typeof OffscreenCanvas === 'function') {
      const jobMesh = new Map(),
        thumbDone = new Set();
      self.addEventListener('message', function (e) {
        const d = e.data;
        if (Array.isArray(d) && d[0] === 'dollItem' && typeof d[3] === 'string') jobMesh.set(d[1], d[3]);
      });
      const origPost = self.postMessage.bind(self);
      function grab(mesh, pic) {
        const S = 96,
          oc = new OffscreenCanvas(S, S),
          ctx = oc.getContext('2d');
        if (pic instanceof Uint8Array) {
          if (pic.length !== 256 * 256 * 4) return;
          const copy = new Uint8ClampedArray(pic.length);
          copy.set(pic);
          const full = new OffscreenCanvas(256, 256);
          full.getContext('2d').putImageData(new ImageData(copy, 256, 256), 0, 0);
          ctx.drawImage(full, 0, 0, S, S);
        } else if (typeof ImageBitmap === 'function' && pic instanceof ImageBitmap)
          ctx.drawImage(pic, 0, 0, S, S);
        else return;
        thumbDone.add(mesh);
        oc.convertToBlob({ type: 'image/png' })
          .then(function (b) {
            ch.postMessage({ t: 'thumb', n: mesh, b: b });
          })
          .catch(function () {
            thumbDone.delete(mesh);
          });
      }
      self.postMessage = function (msg, tr) {
        try {
          if (Array.isArray(msg) && msg[0] === 'dollItem' && msg[2]) {
            const mesh = jobMesh.get(msg[1]);
            jobMesh.delete(msg[1]);
            if (mesh && /^hat_/.test(mesh) && !thumbDone.has(mesh)) grab(mesh, msg[2]);
          }
        } catch (e) {}
        return origPost(msg, tr);
      };
    }
    const TYPE_N = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
    const CT_SIZE = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 };
    const CTOR = {
      5120: Int8Array,
      5121: Uint8Array,
      5122: Int16Array,
      5123: Uint16Array,
      5125: Uint32Array,
      5126: Float32Array,
    };
    function parseGlb(buf) {
      const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
      if (dv.getUint32(0, true) !== 0x46546c67) throw new Error('no es GLB');
      let off = 12,
        json = null,
        bin = new Uint8Array(0);
      while (off < buf.byteLength) {
        const len = dv.getUint32(off, true),
          type = dv.getUint32(off + 4, true),
          data = buf.subarray(off + 8, off + 8 + len);
        if (type === 0x4e4f534a) json = JSON.parse(new TextDecoder().decode(data));
        else if (type === 0x004e4942) bin = data;
        off += 8 + len;
      }
      if (!json) throw new Error('GLB sin JSON');
      return { json, bin };
    }
    function buildGlb(json, bin) {
      const j = new TextEncoder().encode(JSON.stringify(json));
      const jj = new Uint8Array(j.length + ((4 - (j.length % 4)) % 4)).fill(0x20);
      jj.set(j);
      const bb = new Uint8Array(bin.length + ((4 - (bin.length % 4)) % 4));
      bb.set(bin);
      const total = 12 + 8 + jj.length + 8 + bb.length,
        out = new Uint8Array(total),
        dv = new DataView(out.buffer);
      dv.setUint32(0, 0x46546c67, true);
      dv.setUint32(4, 2, true);
      dv.setUint32(8, total, true);
      dv.setUint32(12, jj.length, true);
      dv.setUint32(16, 0x4e4f534a, true);
      out.set(jj, 20);
      const o = 20 + jj.length;
      dv.setUint32(o, bb.length, true);
      dv.setUint32(o + 4, 0x004e4942, true);
      out.set(bb, o + 8);
      return out;
    }
    function readAcc(g, idx) {
      const acc = g.json.accessors[idx];
      if (acc.sparse) throw new Error('accessor sparse no soportado');
      const bv = g.json.bufferViews[acc.bufferView],
        n = TYPE_N[acc.type],
        cs = CT_SIZE[acc.componentType];
      if (!n || !cs) throw new Error('tipo de accessor no soportado');
      const stride = bv.byteStride || n * cs,
        start = (bv.byteOffset || 0) + (acc.byteOffset || 0);
      const dv = new DataView(g.bin.buffer, g.bin.byteOffset, g.bin.byteLength),
        ct = acc.componentType,
        data = new CTOR[ct](acc.count * n);
      for (let i = 0; i < acc.count; i++)
        for (let c = 0; c < n; c++) {
          const o = start + i * stride + c * cs;
          data[i * n + c] =
            ct === 5126
              ? dv.getFloat32(o, true)
              : ct === 5123
                ? dv.getUint16(o, true)
                : ct === 5121
                  ? dv.getUint8(o)
                  : ct === 5125
                    ? dv.getUint32(o, true)
                    : ct === 5122
                      ? dv.getInt16(o, true)
                      : dv.getInt8(o);
        }
      return { data, n, ct, count: acc.count };
    }
    function collect(g) {
      const res = [];
      let name,
        meshName,
        first = true;
      (g.json.nodes || []).forEach((nd) => {
        if (nd.mesh === undefined) return;
        if (nd.translation || nd.rotation || nd.scale || nd.matrix || nd.skin !== undefined)
          throw new Error('nodo con transformación o skin, no soportado');
        const mesh = g.json.meshes[nd.mesh];
        if (first) {
          name = nd.name;
          meshName = mesh.name;
          first = false;
        }
        mesh.primitives.forEach((p) => {
          if ((p.mode !== undefined && p.mode !== 4) || p.material !== undefined || p.targets)
            throw new Error('primitiva no soportada (material/targets/modo)');
          res.push({ p, g });
        });
      });
      if (!res.length) throw new Error('sin mallas');
      return { res, name, meshName };
    }
    function merge(a, b, opt) {
      const ca = collect(a),
        cb = collect(b);
      const prims = ca.res
        .map((x) => ({ p: x.p, g: x.g, tf: false }))
        .concat(cb.res.map((x) => ({ p: x.p, g: x.g, tf: true })));
      const attrs = {};
      prims.forEach(({ p, g }) => {
        for (const k in p.attributes)
          if (!attrs[k]) {
            const acc = g.json.accessors[p.attributes[k]];
            attrs[k] = { type: acc.type, ct: acc.componentType, norm: !!acc.normalized };
          }
      });
      let total = 0,
        totalIdx = 0;
      const parts = prims.map((pt) => {
        const count = pt.g.json.accessors[pt.p.attributes.POSITION].count;
        const ic = pt.p.indices === undefined ? count : pt.g.json.accessors[pt.p.indices].count;
        const part = { count, base: total, tf: pt.tf, p: pt.p, g: pt.g };
        total += count;
        totalIdx += ic;
        return part;
      });
      const pieces = [];
      let binLen = 0;
      const views = [],
        accessors = [],
        attributes = {};
      function addView(u8, target) {
        const pad = (4 - (binLen % 4)) % 4;
        if (pad) {
          pieces.push(new Uint8Array(pad));
          binLen += pad;
        }
        views.push({ buffer: 0, byteOffset: binLen, byteLength: u8.length, target });
        pieces.push(u8);
        binLen += u8.length;
        return views.length - 1;
      }
      for (const k in attrs) {
        const d = attrs[k],
          n = TYPE_N[d.type],
          arr = new CTOR[d.ct](total * n);
        parts.forEach((pt) => {
          const src = pt.p.attributes[k];
          if (src === undefined) {
            if (k === 'COLOR_0')
              arr.fill(
                d.ct === 5126 ? 1 : d.ct === 5123 ? 65535 : 255,
                pt.base * n,
                (pt.base + pt.count) * n,
              );
            return;
          }
          const r = readAcc(pt.g, src);
          if (r.ct !== d.ct || r.n !== n) throw new Error('atributo ' + k + ' incompatible entre sombreros');
          for (let i = 0; i < pt.count * n; i++) arr[pt.base * n + i] = r.data[i];
          if (k === 'POSITION' && pt.tf)
            for (let v = 0; v < pt.count; v++)
              for (let c = 0; c < 3; c++) {
                const i = (pt.base + v) * 3 + c;
                arr[i] = arr[i] * opt.scale + opt.offset[c];
              }
        });
        const acc = {
          bufferView: addView(new Uint8Array(arr.buffer), 34962),
          componentType: d.ct,
          count: total,
          type: d.type,
        };
        if (d.norm) acc.normalized = true;
        if (k === 'POSITION') {
          const mn = [Infinity, Infinity, Infinity],
            mx = [-Infinity, -Infinity, -Infinity];
          for (let i = 0; i < total; i++)
            for (let c = 0; c < 3; c++) {
              const v = arr[i * 3 + c];
              if (v < mn[c]) mn[c] = v;
              if (v > mx[c]) mx[c] = v;
            }
          acc.min = mn;
          acc.max = mx;
        }
        accessors.push(acc);
        attributes[k] = accessors.length - 1;
      }
      const big = total > 65535,
        idx = new (big ? Uint32Array : Uint16Array)(totalIdx);
      let ip = 0;
      parts.forEach((pt) => {
        if (pt.p.indices === undefined) {
          for (let i = 0; i < pt.count; i++) idx[ip++] = pt.base + i;
        } else {
          const r = readAcc(pt.g, pt.p.indices);
          for (let i = 0; i < r.data.length; i++) idx[ip++] = r.data[i] + pt.base;
        }
      });
      accessors.push({
        bufferView: addView(new Uint8Array(idx.buffer), 34963),
        componentType: big ? 5125 : 5123,
        count: totalIdx,
        type: 'SCALAR',
      });
      const idxAcc = accessors.length - 1,
        bin = new Uint8Array(binLen);
      let o = 0;
      pieces.forEach((p) => {
        bin.set(p, o);
        o += p.length;
      });
      const json = {
        asset: a.json.asset || { version: '2.0' },
        scene: 0,
        scenes: [{ nodes: [0] }],
        nodes: [{ name: ca.name, mesh: 0 }],
        meshes: [{ name: ca.meshName, primitives: [{ attributes, indices: idxAcc, mode: 4 }] }],
        accessors,
        bufferViews: views,
        buffers: [{ byteLength: binLen }],
      };
      return buildGlb(json, bin);
    }
    async function getBytes(url) {
      const r = await realFetch(url);
      if (!r.ok) throw new Error(url + ' -> ' + r.status);
      return new Uint8Array(await r.arrayBuffer());
    }
    const cache = new Map();
    self.fetch = async function (input, init) {
      try {
        const url = typeof input === 'string' ? input : (input && input.url) || '';
        if (url.indexOf('smmraw=1') > -1) return realFetch(input, init);
        const m = ITEM_RE.exec(url);
        if (m) {
          if (/^hat_/.test(m[1])) announce(m[1], url);
          const c = COMBOS.map[m[1]];
          if (c && !COMBOS.cfg.test) {
            if (!cache.has(m[1])) {
              const urlB = c.bUrl || url.replace(m[1] + '.glb', c.withName + '.glb').replace(/\?.*$/, '');
              cache.set(
                m[1],
                Promise.all([getBytes(url), getBytes(urlB)]).then(([x, y]) =>
                  merge(parseGlb(x), parseGlb(y), c),
                ),
              );
            }
            try {
              const out = await cache.get(m[1]);
              return new Response(out, { status: 200, headers: { 'Content-Type': 'model/gltf-binary' } });
            } catch (e) {
              COMBOS.cfg.log !== false && console.warn('[combinar-sombreros] fallo, uso el original:', e);
              cache.delete(m[1]);
            }
          }
        }
      } catch (e) {
        COMBOS.cfg.log !== false && console.warn('[combinar-sombreros]', e);
      }
      return realFetch(input, init);
    };
  }
  (function installHatCombo() {
    if (!HC_HOOK) return;
    const map = {};
    if (HC_ACTIVE)
      map[HC_A] = {
        withName: HC_B,
        bUrl: hcIsUrl(HC.b) ? String(HC.b).trim().replace(/\?.*$/, '') : null,
        offset: [Number(HC.ox) || 0, Number(HC.oy) || 0, Number(HC.oz) || 0],
        scale: Number(HC.scale) || 1,
      };
    const payload =
      '(' +
      hcWorkerCode.toString() +
      ')(' +
      JSON.stringify({ cfg: { test: !!HC.test, log: LG.hats }, map }) +
      ');';
    try {
      (W.eval || eval)(payload);
    } catch (e) {
      lgWarn('hats', '[combinar-sombreros] parche en página falló', e);
    }
    WORKER_PARTS.push(payload + '\n');
  })();
  // ── Pegatinas de armas: motor (se instala en la página y en el worker del juego, después del recolor) ──
  const STK_KEY = 'pegatinasArmas.v1',
    STK_MAX = 4;
  const STK_CFG = { on: true, stickers: {} };
  try {
    Object.assign(STK_CFG, JSON.parse(localStorage.getItem(STK_KEY) || '{}'));
  } catch (e) {}
  if (!STK_CFG.stickers || typeof STK_CFG.stickers !== 'object') STK_CFG.stickers = {};
  let stkApi = null;
  // Corre en la página y dentro del Worker del motor: no puede usar nada de fuera.
  function stkInstall(cfg) {
    const GUN = /\/(?:items\/(gun_[A-Za-z0-9_]+)|models\/(gun_[A-Za-z0-9_]+))\.glb/;
    const channel =
      typeof BroadcastChannel === 'function' ? new BroadcastChannel('shellmod-pegatinas') : null;
    const say = (...a) => {
      if (cfg.log !== false) console.log(...a);
    };
    const warn = (...a) => {
      if (cfg.log !== false) console.warn(...a);
    };
    const SIZE = { 5121: 1, 5123: 2, 5125: 4, 5126: 4 },
      COUNT = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
    const GET = { 5121: 'getUint8', 5123: 'getUint16', 5125: 'getUint32', 5126: 'getFloat32' };
    const CTOR = { 5121: Uint8Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
    const toLin = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
    const rad = (d) => (d * Math.PI) / 180;

    function parse(bytes) {
      const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      if (dv.getUint32(0, true) !== 0x46546c67) throw new Error('no es GLB');
      const jsonLen = dv.getUint32(12, true);
      const json = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + jsonLen)));
      const at = 20 + jsonLen;
      const bin =
        at + 8 <= bytes.length ? bytes.slice(at + 8, at + 8 + dv.getUint32(at, true)) : new Uint8Array(0);
      return { json, bin };
    }
    function build(json, bin) {
      const text = new TextEncoder().encode(JSON.stringify(json));
      const jl = Math.ceil(text.length / 4) * 4,
        bl = Math.ceil(bin.length / 4) * 4;
      const out = new Uint8Array(20 + jl + (bl ? 8 + bl : 0));
      const dv = new DataView(out.buffer);
      [0x46546c67, 2, out.length, jl, 0x4e4f534a].forEach((v, i) => dv.setUint32(i * 4, v, true));
      out.fill(32, 20, 20 + jl);
      out.set(text, 20);
      if (bl) {
        dv.setUint32(20 + jl, bl, true);
        dv.setUint32(24 + jl, 0x004e4942, true);
        out.set(bin, 28 + jl);
      }
      return out;
    }
    function read(glb, id) {
      const a = glb.json.accessors[id],
        v = glb.json.bufferViews[a.bufferView];
      if (!v || v.extensions) throw new Error('modelo comprimido');
      const n = COUNT[a.type],
        size = SIZE[a.componentType],
        get = GET[a.componentType];
      const dv = new DataView(glb.bin.buffer),
        start = (v.byteOffset || 0) + (a.byteOffset || 0);
      return Array.from({ length: a.count }, (_, i) =>
        Array.from({ length: n }, (_, k) => dv[get](start + i * (v.byteStride || n * size) + k * size, true)),
      );
    }
    function rotate(p, roll, pitch, yaw) {
      let [x, y, z] = p,
        c = Math.cos(rad(roll)),
        s = Math.sin(rad(roll));
      [y, z] = [y * c - z * s, y * s + z * c];
      c = Math.cos(rad(pitch));
      s = Math.sin(rad(pitch));
      [x, y] = [x * c - y * s, x * s + y * c];
      c = Math.cos(rad(yaw));
      s = Math.sin(rad(yaw));
      [x, z] = [x * c + z * s, -x * s + z * c];
      return [x, y, z];
    }

    // Cuadritos opacos de la imagen: [columna, fila, color lineal].
    function cellsOf(st) {
      const n = st.n,
        raw = atob(st.data),
        cells = [];
      for (let j = 0; j < n; j++)
        for (let i = 0; i < n; i++) {
          const o = (j * n + i) * 4;
          if (raw.charCodeAt(o + 3) >= 128)
            cells.push([i, j, [0, 1, 2].map((k) => toLin(raw.charCodeAt(o + k) / 255))]);
        }
      return cells;
    }
    // Las 4 esquinas de un cuadrito, ya colocadas sobre el arma.
    function quadOf(st, i, j) {
      const n = st.n,
        cell = st.size / n;
      const u0 = (i - n / 2) * cell,
        v1 = (n / 2 - j) * cell,
        u1 = u0 + cell,
        v0 = v1 - cell;
      const world = (u, v) => {
        const r = rotate([0, v, -u], st.roll, st.pitch, st.yaw);
        return [r[0] + st.x, r[1] + st.y, r[2] + st.z];
      };
      return [world(u0, v0), world(u1, v0), world(u1, v1), world(u0, v1)];
    }
    const normalOf = (st, side) => rotate([side, 0, 0], st.roll, st.pitch, st.yaw);

    // Convierte cada cuadrito opaco de la imagen en un cuadrado de color (por las dos caras).
    function addStickers(bytes, list, name) {
      const glb = parse(bytes),
        json = glb.json,
        prim = json.meshes[0].primitives[0];
      const keys = Object.keys(prim.attributes),
        meta = {},
        data = {};
      keys.forEach((k) => {
        const a = json.accessors[prim.attributes[k]];
        meta[k] = { type: a.type, ct: a.componentType, norm: !!a.normalized };
        data[k] = read(glb, prim.attributes[k]);
      });
      if (!data.POSITION || !data.NORMAL || !data.COLOR_0) return bytes;
      const pos = data.POSITION;
      const bbox = [0, 1, 2].map((k) => [
        Math.min(...pos.map((p) => p[k])),
        Math.max(...pos.map((p) => p[k])),
      ]);
      if (channel) {
        let mesh = null;
        try {
          const m0 = meta.COLOR_0.ct === 5126 ? 1 : meta.COLOR_0.ct === 5121 ? 255 : 65535;
          mesh = {
            pos: new Float32Array(pos.flat()),
            nor: new Float32Array(data.NORMAL.flat()),
            col: new Float32Array(data.COLOR_0.flatMap((c) => [c[0] / m0, c[1] / m0, c[2] / m0])),
            idx: Uint32Array.from(read(glb, prim.indices), (r) => r[0]),
          };
        } catch (e) {
          mesh = null;
        }
        channel.postMessage({ gun: name, bbox, mesh });
      }
      if (!list.length) return bytes;

      const index = read(glb, prim.indices).map((r) => r[0]);
      const extraKeys = keys.filter((k) => !['POSITION', 'NORMAL', 'COLOR_0'].includes(k));
      const maxC = meta.COLOR_0.ct === 5126 ? 1 : meta.COLOR_0.ct === 5121 ? 255 : 65535;
      for (const st of list) {
        const cells = cellsOf(st);
        if (pos.length + cells.length * 8 > 65000) {
          warn('[Pegatinas] demasiado detalle, se omite una', name);
          continue;
        }
        let best = 0,
          bd = Infinity;
        pos.forEach((p, i) => {
          const d = (p[0] - st.x) ** 2 + (p[1] - st.y) ** 2 + (p[2] - st.z) ** 2;
          if (d < bd) {
            bd = d;
            best = i;
          }
        });
        const extras = extraKeys.map((k) => data[k][best]); // sigue la pieza más cercana del arma
        for (const [i, j, c] of cells) {
          const quad = quadOf(st, i, j);
          const color = [...c, 1].map((v) => (maxC === 1 ? v : Math.round(v * maxC)));
          for (const side of [1, -1]) {
            const base = pos.length,
              nrm = normalOf(st, side);
            quad.forEach((p) => {
              data.POSITION.push(p);
              data.NORMAL.push(nrm);
              data.COLOR_0.push(color);
              extraKeys.forEach((k, e) => data[k].push(extras[e]));
            });
            index.push(
              ...(side === 1
                ? [base, base + 1, base + 2, base, base + 2, base + 3]
                : [base, base + 2, base + 1, base, base + 3, base + 2]),
            );
          }
        }
      }
      const out = {
        asset: json.asset,
        scene: json.scene,
        scenes: json.scenes,
        nodes: json.nodes,
        meshes: [{ name: json.meshes[0].name, primitives: [{ attributes: {}, mode: 4 }] }],
        accessors: [],
        bufferViews: [],
        buffers: [{ byteLength: 0 }],
      };
      const chunks = [];
      let length = 0;
      const add = (rows, type, ct, norm) => {
        const bin = new Uint8Array(new CTOR[ct](rows.flat()).buffer);
        out.bufferViews.push({ buffer: 0, byteOffset: length, byteLength: bin.length });
        const acc = { bufferView: out.bufferViews.length - 1, componentType: ct, count: rows.length, type };
        if (norm) acc.normalized = true;
        chunks.push([length, bin]);
        length += Math.ceil(bin.length / 4) * 4;
        return out.accessors.push(acc) - 1;
      };
      const np = out.meshes[0].primitives[0];
      keys.forEach((k) => {
        np.attributes[k] = add(data[k], meta[k].type, meta[k].ct, meta[k].norm);
      });
      const fin = [0, 1, 2].map((k) => [
        Math.min(...data.POSITION.map((p) => p[k])),
        Math.max(...data.POSITION.map((p) => p[k])),
      ]);
      out.accessors[np.attributes.POSITION].min = fin.map((m) => m[0]);
      out.accessors[np.attributes.POSITION].max = fin.map((m) => m[1]);
      np.indices = add(
        index.map((i) => [i]),
        'SCALAR',
        5123,
      );
      const bin = new Uint8Array(length);
      chunks.forEach(([o, d]) => bin.set(d, o));
      out.buffers[0].byteLength = length;
      return build(out, bin);
    }

    // Modelo .glb -> malla simple (posiciones, normales, colores, índices) y su caja. Sirve para las vistas previas 3D.
    function meshOf(bytes) {
      const glb = parse(bytes),
        pos = [],
        nor = [],
        col = [],
        idx = [];
      for (const m of glb.json.meshes || [])
        for (const p of m.primitives || []) {
          if (p.attributes.POSITION === undefined || (p.mode !== undefined && p.mode !== 4)) continue;
          const P = read(glb, p.attributes.POSITION),
            base = pos.length;
          const ca = p.attributes.COLOR_0 !== undefined ? glb.json.accessors[p.attributes.COLOR_0] : null;
          const m0 = !ca || ca.componentType === 5126 ? 1 : ca.componentType === 5121 ? 255 : 65535;
          const C = ca ? read(glb, p.attributes.COLOR_0) : null;
          const N = p.attributes.NORMAL !== undefined ? read(glb, p.attributes.NORMAL) : null;
          const I = p.indices !== undefined ? read(glb, p.indices).map((r) => r[0]) : P.map((_, i) => i);
          const nn = N || P.map(() => [0, 0, 0]);
          if (!N)
            for (let i = 0; i + 2 < I.length; i += 3) {
              const a = P[I[i]],
                b = P[I[i + 1]],
                c = P[I[i + 2]];
              const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]],
                v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
              const f = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
              for (let k = 0; k < 3; k++) {
                const q = nn[I[i + k]];
                q[0] += f[0];
                q[1] += f[1];
                q[2] += f[2];
              }
            }
          P.forEach((v, i) => {
            pos.push(v);
            const q = nn[i],
              l = Math.hypot(q[0], q[1], q[2]) || 1;
            nor.push([q[0] / l, q[1] / l, q[2] / l]);
            col.push(C ? [C[i][0] / m0, C[i][1] / m0, C[i][2] / m0] : [0.8, 0.8, 0.8]);
          });
          I.forEach((i) => idx.push(base + i));
        }
      if (!pos.length) throw new Error('sin mallas');
      const bbox = [0, 1, 2].map((k) => {
        let lo = Infinity,
          hi = -Infinity;
        for (const p of pos) {
          if (p[k] < lo) lo = p[k];
          if (p[k] > hi) hi = p[k];
        }
        return [lo, hi];
      });
      return {
        mesh: {
          pos: new Float32Array(pos.flat()),
          nor: new Float32Array(nor.flat()),
          col: new Float32Array(col.flat()),
          idx: Uint32Array.from(idx),
        },
        bbox,
      };
    }

    const original = self.fetch;
    self.fetch = async function (input, init) {
      const res = await original.call(this, input, init);
      const hit = GUN.exec(String((input && input.url) || input));
      if (!hit || !res.ok) return res;
      const name = hit[1] || hit[2],
        list = cfg.on ? cfg.stickers[name] || [] : [];
      try {
        const out = addStickers(new Uint8Array(await res.clone().arrayBuffer()), list, name);
        if (!list.length) return res;
        say('[Pegatinas]', name, list.length, 'pegatina(s)');
        return new Response(out, { status: 200, headers: { 'Content-Type': 'model/gltf-binary' } });
      } catch (e) {
        warn('[Pegatinas] se deja el original', name, e);
        return res;
      }
    };
    return { addStickers, cellsOf, quadOf, normalOf, meshOf };
  }
  (function installStickers() {
    const cfg = JSON.stringify(Object.assign({ log: LG.recolor }, STK_CFG));
    const payload = '(' + stkInstall.toString() + ')(' + cfg + ');';
    try {
      stkApi = (W.eval || eval)(payload);
    } catch (e) {
      lgWarn('recolor', '[pegatinas] parche en página falló, uso el directo', e);
      try {
        stkApi = stkInstall(JSON.parse(cfg));
      } catch (e2) {
        lgWarn('recolor', '[pegatinas]', e2);
      }
    }
    WORKER_PARTS.push(payload + '\n');
  })();
  // Estado compartido: armas detectadas, arma elegida y clic reciente en el inventario
  const STK = {
    boxes: new Map(),
    meshes: new Map(),
    current: '',
    follow: true,
    label: '',
    pending: { until: 0, gun: '', token: 0 },
    msg: '',
    err: false,
    emoji: '',
    n: '32',
    canvas: null,
    pv: null,
    shown: null,
    timer: 0,
    redraw() {},
    refresh() {},
  };
  const stkWaiting = () => STK.pending.until > Date.now();
  function stkPick(gun, label) {
    STK.pending.until = 0;
    STK.current = gun;
    STK.label = label !== undefined ? label : rcNames[gun] || '';
    STK.msg = '';
    STK.err = false;
    STK.redraw();
  }
  // Clic en un objeto del inventario (igual que Combinar sombreros): elige el arma de esa casilla
  function stkClick(mesh, label) {
    const m = String(mesh || '').toLowerCase();
    let ty = '';
    try {
      ty = (infoCtx() || {}).type || '';
    } catch (e) {}
    const isGun = /^gun_/.test(m);
    if (!isGun && ty !== 'primary' && ty !== 'secondary') return;
    const hit = [...STK.boxes.keys()].find((g) => g.toLowerCase() === m);
    if (hit) {
      stkPick(hit, label);
      return;
    }
    const token = ++STK.pending.token;
    STK.pending.gun = isGun ? m : '';
    STK.pending.until = Date.now() + 3000;
    STK.label = label || '';
    STK.msg = '';
    STK.err = false;
    STK.redraw();
    setTimeout(() => {
      if (STK.pending.token === token && stkWaiting()) {
        STK.msg = t('stkNoDet');
        STK.err = true;
        STK.redraw();
      }
    }, 1300);
  }
  function stkEquipped(args, retry) {
    const gun = [...STK.boxes.keys()].find((g) => args.includes('"' + g + '"'));
    if (!gun) {
      if (retry && /gun_/i.test(args)) setTimeout(() => stkEquipped(args, retry - 1), 600);
      return;
    }
    if (stkWaiting() && (!STK.pending.gun || STK.pending.gun === gun.toLowerCase())) stkPick(gun);
    else if (STK.follow) stkPick(gun);
  }
  try {
    new BroadcastChannel('shellmod-pegatinas').onmessage = (e) => {
      const d = e.data || {},
        g = d.gun;
      if (!g) return;
      STK.boxes.set(g, d.bbox);
      if (d.mesh) STK.meshes.set(g, d.mesh);
      if (stkWaiting() && (!STK.pending.gun || STK.pending.gun === g.toLowerCase())) {
        stkPick(g);
        return;
      }
      if (!STK.current) {
        STK.current = g;
        STK.label = rcNames[g] || '';
      }
      clearTimeout(STK.timer);
      STK.timer = setTimeout(() => STK.redraw(), 200);
    };
  } catch (e) {}
  /* ====== Selfie: motor (se ejecuta dentro del Worker del motor; no puede usar nada de fuera) ====== */
  const SELFIE = { worker: null, post: null }; // worker del motor y su postMessage original
  function selfieKit(g) {
    const names = new WeakMap();
    const skinned = new WeakSet();            // programas que tienen uniform `bones[...]` = modelos con esqueleto (arma/jugadores)
    let curProg = null, weaponBudget = 0;
    const P = g.WebGL2RenderingContext && g.WebGL2RenderingContext.prototype;
    const native = {};
    if (P) Object.getOwnPropertyNames(P).forEach((n) => { const d = Object.getOwnPropertyDescriptor(P, n); if (d && typeof d.value === 'function') native[n] = d.value; });
    let skin = null;   // dibujos grabados del muñeco (tu skin)
    const held = { bones: 0, count: 0 };   // arma que tienes en la mano (según el modelo de 1ª persona)
    if (P && P.getUniformLocation) {
      const o = P.getUniformLocation;
      P.getUniformLocation = function (prog, name) {
        const loc = o.call(this, prog, name);
        try { if (loc) { names.set(loc, name); if (/^bones/.test(name)) skinned.add(prog); } } catch (e) {}
        return loc;
      };
    }
    /* ── Cámara: modifica viewProjection / view / viewRotationProjection mientras cam.mode != 'off' ──
       viewProjection = P·V, con P = [a 0 0 0; 0 f 0 0; 0 0 -1 k; 0 0 -1 0] (proyección de far infinito).
       De las filas de VP se recuperan a, f, k y las filas de V (ejes de la cámara + traslación). */
    const cam = { mode: 'off', d: 2.5, up: 0.2, hideWeapon: false, egg: false, eggH: 0.65, color: [0.96, 0.92, 0.84], yaw: 0, lift: 0, tilt: 0.44 };
    const stats = { vp: 0, vrp: 0, view: 0, skip: 0, f: 0, wskip: 0, egg: 0, eggErr: '', skin: 0, skinErr: '', light: '', shade: 1, pose: 0 };
    let camTimer = null, lastCam = null, weaponDraw = false;
    const nrm = (v) => Math.hypot(v[0], v[1], v[2]);
    const camPos = (x, y, z) => [0, 1, 2].map(i => -(x[i] * x[3] + y[i] * y[3] + z[i] * z[3]));
    const near = (c, r) => !!lastCam && Math.hypot(c[0] - lastCam[0], c[1] - lastCam[1], c[2] - lastCam[2]) < (r || 1.5);
    /* ── Huevo 3D del jugador local: se dibuja en la misma escena, con la cámara movida y prueba de profundidad ── */
    const raw = {};
    if (P) ['getUniformLocation', 'useProgram', 'uniformMatrix4fv', 'uniform3f', 'drawArrays'].forEach((n) => { raw[n] = P[n]; });
    const vpProgs = new WeakSet(), eggRes = new WeakMap();
    let eggPitch = 0, eggCam = null, eggVP = null, eggEye = null, eggFwd = [0, 0, -1], eggDone = false;
    function eggMesh(H) {
      const v = [];   // x, y, z, nx, ny, nz, parte (0 = cáscara, 1 = arma)
      const R = H * 0.39, h = H / 2, NA = 24, NB = 16;
      const pt = (i, j) => {
        const t = Math.PI * j / NB, p = 2 * Math.PI * i / NA;
        const r = R * Math.sin(t) * (1 - 0.12 * Math.cos(t));
        const x = r * Math.cos(p), y = h * Math.cos(t), z = r * Math.sin(p);
        return [x, y, z, x / (R * R), y / (h * h), z / (R * R), 0];
      };
      for (let j = 0; j < NB; j++) for (let i = 0; i < NA; i++) {
        v.push(...pt(i, j), ...pt(i + 1, j), ...pt(i, j + 1), ...pt(i + 1, j), ...pt(i + 1, j + 1), ...pt(i, j + 1));
      }
      const box = (lo, hi) => {
        for (let ax = 0; ax < 3; ax++) for (let side = 0; side < 2; side++) {
          const u = (ax + 1) % 3, w = (ax + 2) % 3, n = [0, 0, 0];
          n[ax] = side ? 1 : -1;
          [[0, 0], [1, 0], [0, 1], [1, 0], [1, 1], [0, 1]].forEach(([a, b]) => {
            const q = [0, 0, 0];
            q[ax] = side ? hi[ax] : lo[ax]; q[u] = a ? hi[u] : lo[u]; q[w] = b ? hi[w] : lo[w];
            v.push(...q, ...n, 1);
          });
        }
      };
      // arma sencilla a la derecha, apuntando hacia donde miras (x = derecha, z = adelante)
      box([R * 0.85, -H * 0.12, -H * 0.05], [R * 1.2, -H * 0.02, H * 0.6]);
      return new Float32Array(v);
    }
    function eggSetup(gl, H) {
      const sh = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
        return s;
      };
      const prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, `#version 300 es
        layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in float part;
        uniform mat4 vp; uniform vec3 center; uniform vec3 fwd;
        out vec3 vn; out float vpart;
        void main() {
          vec3 r = vec3(-fwd.z, 0.0, fwd.x);
          mat3 m = mat3(r, vec3(0.0, 1.0, 0.0), fwd);
          vn = m * n; vpart = part;
          gl_Position = vp * vec4(center + m * p, 1.0);
        }`));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, `#version 300 es
        precision mediump float;
        in vec3 vn; in float vpart; uniform vec3 color; out vec4 o;
        void main() {
          float l = 0.55 + 0.45 * max(dot(normalize(vn), normalize(vec3(0.4, 0.8, 0.3))), 0.0);
          o = vec4((vpart > 0.5 ? vec3(0.16, 0.17, 0.2) : color) * l, 1.0);
        }`));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
      const u = (n) => raw.getUniformLocation.call(gl, prog, n);
      const data = eggMesh(H), vao = gl.createVertexArray(), buf = gl.createBuffer();
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      [[0, 3, 0], [1, 3, 12], [2, 1, 24]].forEach(([i, n, off]) => {
        gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 28, off);
      });
      return { prog, vao, H, count: data.length / 7, vp: u('vp'), center: u('center'), fwd: u('fwd'), color: u('color') };
    }
    // Graba UN frame del muñeco del menú: solo lo que hace falta para repetir sus dibujos sólidos
    const REPLAY = /^(useProgram|uniform|activeTexture|bindTexture|bindBuffer$|bufferData|bufferSubData|bindVertexArray|frontFace|drawElements|drawArrays)/;
    function captureSkin(e) {
      skin = null;
      stats.skin = 0; stats.skinErr = '';
      if (!e || !e.doll || !e.gl) { stats.skinErr = 'el muñeco no está cargado (engine: ' + (e ? 'sí' : 'no') + ', doll: ' + (e && e.doll ? 'sí' : 'no') + ', gl: ' + (e && e.gl ? 'sí' : 'no') + ')'; return; }
      const calls = [], undo = [];
      let solid = true, inst = null, draws = 0;
      Object.keys(native).forEach((n) => {
        if (n !== 'depthMask' && !REPLAY.test(n)) return;
        const o = P[n];
        P[n] = function () {
          if (n === 'depthMask') solid = !!arguments[0];
          else {
            const a = Array.from(arguments, (v) => ArrayBuffer.isView(v) ? v.slice() : (Array.isArray(v) ? v.slice() : v));
            const isDraw = /^draw/.test(n);
            // matriz del huevo: primeros 64 bytes del buffer de instancia
            if (n === 'bufferData' && !inst && a[1] && a[1].byteLength >= 64) inst = new Float32Array(a[1].buffer.slice(a[1].byteOffset, a[1].byteOffset + 64));
            if (!isDraw || solid) { calls.push([n, a]); if (isDraw) draws++; }   // los transparentes (aro del suelo) se omiten
          }
          return o.apply(this, arguments);
        };
        undo.push(() => { P[n] = o; });
      });
      capturing = true;
      try { e.drawDoll(performance.now()); }
      catch (x) { stats.skinErr = String(x && x.message || x).slice(0, 200); }
      finally { capturing = false; undo.forEach(u => u()); }
      try { e.setDoll(false); } catch (x) {}
      if (stats.skinErr) return;
      if (!draws || !inst) { stats.skinErr = 'no se pudo leer el muñeco (dibujos: ' + draws + ')'; return; }
      levelPose(calls, inst);
      // las armas son los dibujos con esqueleto: se apunta cada una para luego mostrar solo la equipada
      const guns = [];
      let world = -1, bones = 0;
      calls.forEach(([n, a], i) => {
        if (n === 'uniformMatrix4fv') {
          const nm = names.get(a[0]) || '';
          if (nm === 'world') world = i; else if (/^bones/.test(nm)) bones = a[2].length;
        } else if (/^draw/.test(n)) {
          if (n === 'drawElements' && bones) guns.push({ draw: i, world, bones, count: a[1] });
          bones = 0;
        }
      });
      skin = { gl: e.gl, calls, inst, guns };
    }
    const mul = (a, b) => {   // 4x4 en columna-mayor
      const out = new Float32Array(16);
      for (let col = 0; col < 4; col++) for (let row = 0; row < 4; row++)
        for (let k = 0; k < 4; k++) out[4 * col + row] += a[4 * k + row] * b[4 * col + k];
      return out;
    };
    /* El huevo del menú mira hacia el ratón: se endereza todo (cáscara, estampa, sombrero y arma) como una sola pieza */
    function levelPose(calls, inst) {
      const unit = (i) => { const l = Math.hypot(inst[i], inst[i + 1], inst[i + 2]) || 1; return [inst[i] / l, inst[i + 1] / l, inst[i + 2] / l]; };
      const now = [unit(0), unit(4), unit(8)], z = now[2], len = Math.hypot(z[0], z[2]);
      stats.pose = Math.round(Math.asin(Math.max(-1, Math.min(1, z[1]))) * 180 / Math.PI);   // inclinación que traía del menú
      if (len < 0.1) return;
      const zx = z[0] / len, zz = z[2] / len, level = [[zz, 0, -zx], [0, 1, 0], [zx, 0, zz]];
      const D = new Float32Array(16);
      D[15] = 1;
      for (let col = 0; col < 3; col++) for (let row = 0; row < 3; row++)
        for (let k = 0; k < 3; k++) D[4 * col + row] += level[k][row] * now[k][col];
      const c = [inst[12], inst[13], inst[14]];   // se gira alrededor del centro de la cáscara
      for (let i = 0; i < 3; i++) D[12 + i] = c[i] - (D[i] * c[0] + D[4 + i] * c[1] + D[8 + i] * c[2]);
      calls.forEach(([n, a]) => {
        if (n === 'bufferData' && a[1] && a[1].byteLength === 128) {
          const m = new Float32Array(a[1].buffer, a[1].byteOffset, 16);
          m.set(mul(D, m));
        } else if (n === 'uniformMatrix4fv' && names.get(a[0]) === 'world') a[2].set(mul(D, a[2]));
      });
      inst.set(mul(D, inst));
    }
    /* ── Luz del mundo: se lee del programa del mapa que se acaba de dibujar y se le pasa a la skin ── */
    const LIGHT = ['sunDirection', 'sunColor', 'hemiSky', 'hemiGround', 'vFogColor', 'vFogInfos', 'shadowsOn', 'shadowMat', 'shadowSampler'];
    const SHADOW_UNIT = 7;
    const gameLight = {};      // últimas luces que el juego puso en sus programas (no las del muñeco)
    let capturing = false, shadeRes = null, shadeTick = 0, shade = 1;
    function readLight(gl, prog) {
      const light = {};
      LIGHT.forEach((n) => {
        const loc = native.getUniformLocation.call(gl, prog, n);
        if (loc) light[n] = gl.getUniform(prog, loc);
      });
      return light;
    }
    function applyLight(gl, prog, light, mm) {
      const done = new Set(), count = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < count; i++) {
        const u = gl.getActiveUniform(prog, i);
        if (!u) continue;
        const n = u.name, v = n === 'cameraPosition' ? mm.toDoll([eggCam[0] - mm.M[12], eggCam[1] - mm.M[13], eggCam[2] - mm.M[14]], mm.s) : light[n];
        if (v === undefined || v === null) continue;
        const loc = native.getUniformLocation.call(gl, prog, n);
        if (n === 'sunDirection') native.uniform3fv.call(gl, loc, mm.toDoll(v, 1));
        else if (n === 'shadowMat') native.uniformMatrix4fv.call(gl, loc, false, mul(v, mm.M));
        else if (n === 'shadowSampler') native.uniform1i.call(gl, loc, SHADOW_UNIT);
        else if (u.type === 35665) native.uniform3fv.call(gl, loc, v);
        else if (u.type === 35666) native.uniform4fv.call(gl, loc, v);
        else if (u.type === 5126) native.uniform1f.call(gl, loc, Number(v));
        else native.uniform1i.call(gl, loc, Number(v));
        done.add(n);
      }
      return done;
    }
    /* ── ¿Estás en sombra? Se consulta el mapa de sombras en varios puntos del huevo y se lee un píxel ── */
    function measureShade(gl, shadowMat, depthCompare) {
      if (!shadeRes || shadeRes.gl !== gl || shadeRes.cmp !== depthCompare) {
        const sh = (type, src) => {
          const o = gl.createShader(type);
          gl.shaderSource(o, src); gl.compileShader(o);
          if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o));
          return o;
        };
        const prog = gl.createProgram();
        gl.attachShader(prog, sh(gl.VERTEX_SHADER, `#version 300 es
          void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0.0, 1.0); }`));
        gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, `#version 300 es
          precision highp float; precision highp sampler2DShadow;
          uniform ${depthCompare ? 'sampler2DShadow' : 'sampler2D'} map; uniform mat4 sm; uniform vec3 feet; uniform float h; out vec4 o;
          float lit(vec3 d) {
            vec4 c = sm * vec4(feet + d * h, 1.0);
            vec3 q = c.xyz / c.w * 0.5 + 0.5;
            if (any(lessThan(q, vec3(0.0))) || any(greaterThan(q, vec3(1.0)))) return 1.0;
            return ${depthCompare ? 'texture(map, vec3(q.xy, q.z - 0.003))' : 'step(q.z - 0.003, texture(map, q.xy).r)'};
          }
          void main() {
            float v = lit(vec3(0.0, 1.05, 0.0)) + lit(vec3(0.0, 0.6, 0.0)) + lit(vec3(0.4, 0.6, 0.0)) +
                      lit(vec3(-0.4, 0.6, 0.0)) + lit(vec3(0.0, 0.6, 0.4)) + lit(vec3(0.0, 0.6, -0.4));
            o = vec4(vec3(v / 6.0), 1.0);
          }`));
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
        const u = (n) => native.getUniformLocation.call(gl, prog, n);
        const rb = gl.createRenderbuffer(), fb = gl.createFramebuffer(), oldRb = gl.getParameter(gl.RENDERBUFFER_BINDING);
        gl.bindRenderbuffer(gl.RENDERBUFFER, rb);
        gl.renderbufferStorage(gl.RENDERBUFFER, gl.RGBA8, 1, 1);
        gl.bindRenderbuffer(gl.RENDERBUFFER, oldRb);
        shadeRes = { gl, cmp: depthCompare, prog, fb, rb, vao: gl.createVertexArray(), map: u('map'), sm: u('sm'), feet: u('feet'), h: u('h') };
      }
      const r = shadeRes, px = new Uint8Array(4);
      const draw = gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING), read = gl.getParameter(gl.READ_FRAMEBUFFER_BINDING);
      const pack = gl.getParameter(gl.PIXEL_PACK_BUFFER_BINDING), view = gl.getParameter(gl.VIEWPORT);
      const depth = gl.isEnabled(gl.DEPTH_TEST), scissor = gl.isEnabled(gl.SCISSOR_TEST);
      gl.bindFramebuffer(gl.FRAMEBUFFER, r.fb);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, r.rb);
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
      gl.viewport(0, 0, 1, 1);
      native.disable.call(gl, gl.DEPTH_TEST); native.disable.call(gl, gl.SCISSOR_TEST);
      native.useProgram.call(gl, r.prog);
      native.bindVertexArray.call(gl, r.vao);
      native.uniform1i.call(gl, r.map, SHADOW_UNIT);
      native.uniformMatrix4fv.call(gl, r.sm, false, shadowMat);
      native.uniform3f.call(gl, r.feet, eggEye[0], eggEye[1] - 0.08 - cam.eggH / 2, eggEye[2]);
      native.uniform1f.call(gl, r.h, cam.eggH);
      native.drawArrays.call(gl, gl.TRIANGLES, 0, 3);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, draw); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, read);
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, pack);
      gl.viewport(view[0], view[1], view[2], view[3]);
      if (depth) native.enable.call(gl, gl.DEPTH_TEST);
      if (scissor) native.enable.call(gl, gl.SCISSOR_TEST);
      return px[0] / 255;
    }
    // VP_juego · M, donde M lleva el muñeco (pies en el origen del menú) a tu posición y dirección
    function skinMatrix(inst) {
      const s = cam.eggH / 0.65;
      const th = Math.atan2(-eggFwd[0], -eggFwd[2]) - Math.atan2(inst[8], inst[10]) + cam.yaw;   // el frente del modelo es -z
      const c = Math.cos(th) * s, n = Math.sin(th) * s, px = inst[12], pz = inst[14];   // en vertical el suelo del muñeco es y = 0
      const tx = eggEye[0] - (c * px + n * pz), ty = eggEye[1] - 0.08 - cam.eggH / 2 + cam.lift, tz = eggEye[2] - (-n * px + c * pz);
      const M = [c, 0, -n, 0, 0, s, 0, 0, n, 0, c, 0, tx, ty, tz, 1];
      const a = Math.max(-cam.tilt, Math.min(cam.tilt, eggPitch));                 // inclinación limitada
      const ca = Math.cos(a), sa = Math.sin(a), t = 1 - ca, rx = -eggFwd[2], rz = eggFwd[0];   // eje: tu derecha
      const R = [ca + t * rx * rx, sa * rz, t * rx * rz, 0, -sa * rz, ca, sa * rx, 0, t * rx * rz, -sa * rx, ca + t * rz * rz, 0, 0, 0, 0, 1];
      const C = [eggEye[0], eggEye[1] - 0.08 + cam.lift, eggEye[2]];                 // centro del huevo
      for (let i = 0; i < 3; i++) R[12 + i] = C[i] - (R[i] * C[0] + R[4 + i] * C[1] + R[8 + i] * C[2]);
      const T = mul(R, M);
      const toDoll = (v, k) => {
        const q = [0, 1, 2].map(i => R[4 * i] * v[0] + R[4 * i + 1] * v[1] + R[4 * i + 2] * v[2]);   // deshace la inclinación
        return new Float32Array([(q[0] * c - q[2] * n) / s / k, q[1] / k, (q[0] * n + q[2] * c) / s / k]);
      };
      return { vp: mul(eggVP, T), M: T, s, toDoll };
    }
    function drawSkin(gl) {
      const unit = gl.getParameter(gl.ACTIVE_TEXTURE);
      const prog = curProg, vao = gl.getParameter(gl.VERTEX_ARRAY_BINDING), buf = gl.getParameter(gl.ARRAY_BUFFER_BINDING);
      const front = gl.getParameter(gl.FRONT_FACE), cull = gl.isEnabled(gl.CULL_FACE), blend = gl.isEnabled(gl.BLEND);
      const textures = new Map();   // unidad -> textura que tenía el juego
      let shadowPrev = null;
      try {
        const mm = skinMatrix(skin.inst), light = Object.assign({}, gameLight, readLight(gl, prog));
        // mapa de sombras: se pasa a una unidad libre para que no choque con las texturas de la skin
        const shLoc = light.shadowSampler !== undefined && native.getUniformLocation.call(gl, prog, 'shadowSampler');
        if (shLoc) {
          native.activeTexture.call(gl, gl.TEXTURE0 + light.shadowSampler);
          const tex = gl.getParameter(gl.TEXTURE_BINDING_2D), smp = gl.getParameter(gl.SAMPLER_BINDING);
          native.activeTexture.call(gl, gl.TEXTURE0 + SHADOW_UNIT);
          shadowPrev = [gl.getParameter(gl.TEXTURE_BINDING_2D), gl.getParameter(gl.SAMPLER_BINDING)];
          native.bindTexture.call(gl, gl.TEXTURE_2D, tex);
          gl.bindSampler(SHADOW_UNIT, smp);
          if (light.shadowsOn && light.shadowMat && shadeTick++ % 4 === 0) {
            let type = 0;
            for (let i = 0; i < gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS); i++) {
              const u = gl.getActiveUniform(prog, i);
              if (u && u.name === 'shadowSampler') type = u.type;
            }
            try { shade = measureShade(gl, light.shadowMat, type === 35682); } catch (e) { stats.skinErr = 'sombra: ' + (e && e.message || e); }
          }
          native.activeTexture.call(gl, unit);
        }
        if (light.sunColor) light.sunColor = Array.from(light.sunColor, v => v * (light.shadowsOn ? shade : 1));   // en sombra no le da el sol
        stats.shade = +shade.toFixed(2);
        let replaced = new Set();
        const got = new Set();
        native.disable.call(gl, gl.CULL_FACE); native.disable.call(gl, gl.BLEND);
        const guns = skin.guns;
        const gun = guns.filter(w => w.bones === held.bones)
          .sort((p, q) => Math.abs(p.count - held.count) - Math.abs(q.count - held.count))[0] || guns[0];
        for (let i = 0; i < skin.calls.length; i++) {
          let [n, a] = skin.calls[i];
          if (guns.some(w => w !== gun && w.draw === i)) continue;                 // la otra arma no se dibuja
          if (gun && i === gun.world) {
            // misma mano que la principal; sin la inclinación de la pose del menú (se inclina junto con todo el huevo)
            const len = Math.hypot(skin.inst[8], skin.inst[10]) || 1, zx = skin.inst[8] / len, zz = skin.inst[10] / len;
            const w = skin.calls[guns[0].world][1][2];
            
            a = [a[0], a[1], new Float32Array([zz, 0, -zx, 0, 0, 1, 0, 0, zx, 0, zz, 0, w[12], w[13], w[14], 1])];
          }
          if (n === 'bindTexture' && a[0] === gl.TEXTURE_2D) {
            const u = gl.getParameter(gl.ACTIVE_TEXTURE);
            if (!textures.has(u)) textures.set(u, gl.getParameter(gl.TEXTURE_BINDING_2D));
          }
          if (/^uniform/.test(n) && replaced.has(names.get(a[0]))) continue;     // luz del menú: se ignora
          if (n === 'uniformMatrix4fv' && names.get(a[0]) === 'viewProjection') native[n].call(gl, a[0], false, mm.vp);
          else native[n].apply(gl, a);
          if (n === 'useProgram') { replaced = applyLight(gl, a[0], light, mm); replaced.forEach(x => got.add(x)); }
        }
        stats.skin++;
        stats.light = 'mapa: ' + Object.keys(light).join(',') + ' | skin: ' + [...got].join(',');
      } catch (e) { stats.skinErr = String(e && e.message || e).slice(0, 200); skin = null; }
      finally {
        if (shadowPrev) {
          native.activeTexture.call(gl, gl.TEXTURE0 + SHADOW_UNIT);
          native.bindTexture.call(gl, gl.TEXTURE_2D, shadowPrev[0]);
          gl.bindSampler(SHADOW_UNIT, shadowPrev[1]);
        }
        textures.forEach((t, u) => { native.activeTexture.call(gl, u); native.bindTexture.call(gl, gl.TEXTURE_2D, t); });
        native.activeTexture.call(gl, unit);
        native.useProgram.call(gl, prog);
        native.bindVertexArray.call(gl, vao);
        native.bindBuffer.call(gl, gl.ARRAY_BUFFER, buf);
        native.frontFace.call(gl, front);
        if (cull) native.enable.call(gl, gl.CULL_FACE);
        if (blend) native.enable.call(gl, gl.BLEND);
      }
    }
    function drawEgg(gl) {
      if (skin && skin.gl === gl) return drawSkin(gl);
      const oldProg = curProg, oldVao = gl.getParameter(gl.VERTEX_ARRAY_BINDING), oldBuf = gl.getParameter(gl.ARRAY_BUFFER_BINDING);
      const cull = gl.isEnabled(gl.CULL_FACE), blend = gl.isEnabled(gl.BLEND);
      try {
        let r = eggRes.get(gl);
        if (!r || r.H !== cam.eggH) { r = eggSetup(gl, cam.eggH); eggRes.set(gl, r); }
        raw.useProgram.call(gl, r.prog);
        gl.bindVertexArray(r.vao);
        gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND);
        raw.uniformMatrix4fv.call(gl, r.vp, false, eggVP);
        raw.uniform3f.call(gl, r.center, eggEye[0], eggEye[1] - 0.08, eggEye[2]);   // el ojo queda 0,08 u. sobre el centro
        raw.uniform3f.call(gl, r.fwd, eggFwd[0], eggFwd[1], eggFwd[2]);
        raw.uniform3f.call(gl, r.color, cam.color[0], cam.color[1], cam.color[2]);
        raw.drawArrays.call(gl, gl.TRIANGLES, 0, r.count);
        stats.egg++;
      } catch (e) { stats.eggErr = String(e && e.message || e).slice(0, 200); }
      finally {
        raw.useProgram.call(gl, oldProg);
        gl.bindVertexArray(oldVao);
        gl.bindBuffer(gl.ARRAY_BUFFER, oldBuf);
        if (cull) gl.enable(gl.CULL_FACE);
        if (blend) gl.enable(gl.BLEND);
      }
    }
    function modRows(x, y, z, tr) {
      x = x.slice(); y = y.slice(); z = z.slice();
      x = x.map(v => -v);                   // selfie: cámara delante del jugador, mirándolo
      z = z.map(v => -v);
      if (tr) z[3] -= cam.d;
      if (tr) y[3] -= cam.up;
      return [x, y, z];
    }
    const build = (rows) => {              // rows[i][j] -> columna-mayor
      const out = new Float32Array(16);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) out[4 * j + i] = rows[i][j];
      return out;
    };
    function modMatrix(name, m) {
      const R = (i) => [m[i], m[4 + i], m[8 + i], m[12 + i]];
      if (name === 'view') {
        const x = R(0), y = R(1), z = R(2), w = R(3);
        if (Math.abs(w[3] - 1) > 1e-3 || Math.abs(nrm(z) - 1) > 0.05 || Math.abs(nrm(x) - 1) > 0.05) return null;
        if (!near(camPos(x, y, z))) return null;
        const r = modRows(x, y, z, true);
        stats.view++;
        return build([r[0], r[1], r[2], [0, 0, 0, 1]]);
      }
      const r0 = R(0), r1 = R(1), r2 = R(2), r3 = R(3);
      const a = nrm(r0), f = nrm(r1);
      if (!(a > 1e-4 && f > 1e-4)) return null;
      const x = r0.map(v => v / a), y = r1.map(v => v / f), z = r3.map(v => -v);
      if (Math.abs(nrm(z) - 1) > 0.05) return null;
      const k = r2[3] - r3[3];
      const tr = name === 'viewProjection';
      if (tr) stats.f = +f.toFixed(3);                       // focal vertical = 1/tan(FOV/2)
      if (tr && !near(camPos(x, y, z))) return null;        // otra pasada (p. ej. el arma): no tocar
      const r = modRows(x, y, z, tr);
      const nz = r[2].map(v => -v);
      const row2 = nz.slice(); row2[3] += k;
      tr ? stats.vp++ : stats.vrp++;
      const out = build([r[0].map(v => a * v), r[1].map(v => f * v), row2, nz]);
      if (tr) {
        eggVP = out; eggEye = camPos(x, y, z); eggCam = camPos(r[0], r[1], r[2]);
        const hx = r3[0], hz = r3[2], len = Math.hypot(hx, hz);   // hacia dónde miras, en horizontal
        if (len > 0.05) eggFwd = [hx / len, 0, hz / len];
        eggPitch = Math.atan2(r3[1], len);   // arriba (+) o abajo (-)
      }
      return out;
    }
    if (P && P.uniformMatrix4fv && P.uniform3f) {
      const oM = P.uniformMatrix4fv, o3 = P.uniform3f;
      P.uniform3f = function (l, x, y, z) {
        try {
          const n = names.get(l);
          if (n === 'cameraPosition') lastCam = [x, y, z];
          else if (!capturing && (n === 'sunColor' || n === 'sunDirection' || n === 'hemiSky' || n === 'hemiGround')) gameLight[n] = [x, y, z];
        } catch (e) {}
        return o3.apply(this, arguments);
      };
      P.uniformMatrix4fv = function (l, t, d, so, len) {
        if (cam.mode !== 'off') {
          try {
            const nmx = names.get(l);
            if (nmx === 'world') {
              // ¿es el modelo del propio jugador (arma/mano de primera persona)? Su origen está pegado a la cámara original
              const o = so | 0;
              const w16 = ArrayBuffer.isView(d) ? d.subarray(o, o + (len || 16)) : null;
              if (w16 && w16.length >= 16) {
                const t3 = [w16[12], w16[13], w16[14]];
                weaponDraw = near(t3, 0.35);
                if (weaponDraw) weaponBudget = 4;   // como mucho 4 dibujos por frame
              }
            } else if (weaponDraw && /^bones/.test(nmx || '')) {
              held.bones = len || d.length;
            } else if (nmx === 'viewProjection' || nmx === 'viewRotationProjection' || nmx === 'view') {
              const o = so | 0;
              const src = ArrayBuffer.isView(d) ? d.subarray(o, o + (len || 16)) : null;
              if (src && src.length >= 16) {
                const m2 = modMatrix(nmx, src);
                if (m2) { if (nmx === 'viewProjection') vpProgs.add(curProg); return oM.call(this, l, t, m2); }
                stats.skip++;
              }
            }
          } catch (e) {}
        }
        return oM.apply(this, arguments);
      };
    }
    // No dibujar el arma/mano real del selfie: se saltan las llamadas de dibujo NO instanciadas que siguen a un `world`
    // pegado a la cámara original (los demás jugadores se dibujan por instancias y no se tocan).
    // Solo se salta el dibujo del modelo con esqueleto pegado a la cámara: el `world` cercano marca el modelo, y solo cuenta
    // mientras el programa activo sea el de los modelos con esqueleto (si se cambia de programa, ya es el mapa/cielo/etc.),
    // con un tope de 4 dibujos por frame como seguro.
    if (P) {
      if (P.useProgram) {
        const ou = P.useProgram;
        P.useProgram = function (prog) {
          curProg = prog;
          if (!skinned.has(prog)) weaponDraw = false;
          return ou.apply(this, arguments);
        };
      }
      ['drawElements', 'drawArrays', 'drawRangeElements', 'drawElementsInstanced', 'drawArraysInstanced'].forEach((n) => {
        const od = P[n];
        if (!od) return;
        const instanced = /Instanced/.test(n);
        P[n] = function () {
          if (n === 'drawElements' && weaponDraw && weaponBudget > 0 && cam.mode !== 'off' && skinned.has(curProg)) held.count = arguments[1];
          if (!instanced && weaponDraw && weaponBudget > 0 && cam.mode !== 'off' && cam.hideWeapon && skinned.has(curProg)) {
            weaponBudget--; stats.wskip++;
            return;
          }
          const res = od.apply(this, arguments);
          // una vez por frame, justo después de la primera geometría del mapa (misma pasada y mismo buffer de profundidad)
          if (!eggDone && cam.egg && cam.mode !== 'off' && eggVP && vpProgs.has(curProg) && !skinned.has(curProg) &&
              this.isEnabled(this.DEPTH_TEST) && this.getParameter(this.DEPTH_WRITEMASK)) {
            eggDone = true;
            queueMicrotask(() => { eggDone = false; });   // el frame se dibuja en una sola tarea
            drawEgg(this);
          }
          return res;
        };
      });
    }
    function setCam(o) {
      const was = cam.mode;
      cam.mode = o.mode || 'off';
      cam.hideWeapon = !!o.hideWeapon;
      cam.egg = !!o.egg;
      cam.lift = Number(o.lift) || 0;
      if (typeof o.tilt === 'number') cam.tilt = o.tilt * Math.PI / 180;
      cam.yaw = (Number(o.yaw) || 0) * Math.PI / 180;
      if (typeof o.eggH === 'number') cam.eggH = o.eggH;
      const hex = /^#([0-9a-f]{6})$/i.exec(o.color || '');
      if (hex) cam.color = [0, 2, 4].map(i => parseInt(hex[1].slice(i, i + 2), 16) / 255);
      if (cam.mode !== 'off' && was === 'off') { stats.egg = 0; stats.eggErr = ''; eggVP = null; eggDone = false; weaponDraw = false; }
      if (cam.mode === 'off') weaponDraw = false;
      if (typeof o.d === 'number') cam.d = o.d;
      if (typeof o.up === 'number') cam.up = o.up;
      clearTimeout(camTimer);
      // tope de seguridad: nunca más de 5 s seguidos
      if (cam.mode !== 'off') camTimer = setTimeout(() => { cam.mode = 'off'; }, Math.min(o.ms || 5000, 5000));
    }
    return { setCam, captureSkin, error: () => stats.skinErr };
  }
  function selfieWorker(kit) {
    const post = (o) => {
      try {
        self.postMessage({ __ss: 1, d: o });
      } catch (e) {}
    };
    self.addEventListener('message', (ev) => {
      const w = ev.data;
      if (!w || !w.__ss) return;
      ev.stopImmediatePropagation(); // el juego no ve nuestros mensajes
      const m = w.d || {};
      if (m.mode !== 'off') {
        // graba tu skin con la cámara aún sin modificar
        kit.setCam({ mode: 'off' });
        let why = '';
        try {
          kit.captureSkin(self.engine);
          why = kit.error();
        } catch (e) {
          why = String((e && e.message) || e);
        }
        if (why) post({ why });
      }
      kit.setCam(m);
    });
  }
  WORKER_PARTS.push(
    'try{(' + selfieWorker.toString() + ')((' + selfieKit.toString() + ')(self));}catch(e){console.warn("[selfie]",e);}\n',
  );
  // Un solo envoltorio del Worker para todos los parches (estampas + sombreros + pegatinas)
  (function installWorkerProxy() {
    if (!WORKER_PARTS.length) return;
    const Orig = W.Worker;
    if (!Orig) return;
    const all = WORKER_PARTS.join('\n'),
      payloadUrl = URL.createObjectURL(new Blob([all], { type: 'text/javascript' }));
    W.Worker = new Proxy(Orig, {
      construct(T, args) {
        const isEngine = /\/rust\/worker\.js/.test(String(args[0]));
        try {
          const abs = new URL(String(args[0]), W.location.href);
          if (abs.origin === W.location.origin) {
            const wasModule = !!(args[1] && args[1].type === 'module');
            const mod = wasModule && !isEngine; // el motor va en modo clásico: así self.engine queda accesible
            if (isEngine) args[1] = Object.assign({}, args[1], { type: 'classic' });
            const boot = mod
              ? 'import ' + JSON.stringify(payloadUrl) + ';\nimport ' + JSON.stringify(abs.href) + ';'
              : all + '\nimportScripts(' + JSON.stringify(abs.href) + ');';
            args[0] = URL.createObjectURL(new Blob([boot], { type: 'text/javascript' }));
          }
        } catch (e) {
          lgWarn('hats', '[stampswap/hatcombo] no se pudo envolver el worker', e);
        }
        const worker = Reflect.construct(T, args);
        if (isEngine) {
          SELFIE.worker = worker;
          SELFIE.post = Orig.prototype.postMessage;
          worker.addEventListener('message', (ev) => {
            const m = ev.data;
            if (!m || !m.__ss) return;
            ev.stopImmediatePropagation();
            mmToast(
              (settings.lang === 'es' ? 'Sin skin, uso un huevo liso: ' : 'No skin, using a plain egg: ') + m.d.why,
            );
          });
        }
        try {
          rcWatchEquip(worker);
        } catch (e) {}
        return worker;
      },
    });
  })();
  (function installOwnershipPatch() {
    const KEY = 'idk_ran_out_of_names';
    W.__smmBridge = W.__smmBridge || { v: 2, patched: false };
    W.__smmOwnAll = false;
    const state = W[KEY] || (W[KEY] = { transforms: [], installed: false });
    state.transforms.push((src) => {
      const re = /if\(this\.inventory\[(\w+)\]&&this\.inventory\[\1\]\.id===(\w+)\.id\)return!0;return!1/g;
      let out = src.replace(
        re,
        'if((window.__smmInv=this.inventory),this.inventory[$1]&&this.inventory[$1].id===$2.id)return!0;return!!window.__smmOwnAll',
      );
      if (out !== src) W.__smmBridge.patched = true;
      console.log(
        out !== src
          ? '[Neonix] ownership patch applied'
          : '[Neonix] ownership pattern not found (is Skin Hacks running too?)',
      );
      return out;
    });
    if (state.installed) return;
    state.installed = true;
    const original = W.Node.prototype.appendChild;
    W.Node.prototype.appendChild = function (node) {
      const sc = node;
      if (sc && sc.tagName === 'SCRIPT' && sc.src && /\/js\/shellshock\.js(\?|$)/.test(sc.src)) {
        try {
          const xhr = new W.XMLHttpRequest();
          xhr.open('GET', sc.src, false);
          xhr.send();
          if (xhr.status === 200) {
            let src = xhr.responseText;
            for (const tr of state.transforms) {
              try {
                src = tr(src);
              } catch (e) {
                console.error('[patcher] transform failed:', e);
              }
            }
            sc.src = W.URL.createObjectURL(new W.Blob([src], { type: 'text/javascript' }));
          }
        } catch (e) {
          console.error('[patcher] failed:', e);
        }
      }
      return original.call(this, node);
    };
  })();
  // PARCHE DE PROPIEDAD (respaldo, SIEMPRE activo): envuelve isItemOwned de la cuenta ya cargada,
  // por si no se pudo reescribir el código del juego. Solo desbloquea mientras __smmOwnAll (modo faltantes) esté activo.
  setInterval(() => {
    try {
      const acc = W.extern && W.extern.account;
      if (!acc || typeof acc.isItemOwned !== 'function') return;
      // Vista previa local: mientras el modo faltantes está activo no se envía nada de equipamiento al servidor
      if (typeof acc.syncToServer === 'function' && !acc.syncToServer.__smmGuard) {
        const sync = acc.syncToServer;
        const guard = function () {
          if (W.__smmOwnAll) return;
          return sync.apply(this, arguments);
        };
        guard.__smmGuard = true;
        acc.syncToServer = guard;
      }
      if (acc.inventory) W.__smmInv = acc.inventory; // W.__smmInv = inventario real, se refresca siempre
      if (acc.isItemOwned.__smmWrap) {
        W.__smmBridge.patched = true;
        return;
      }
      const orig = acc.isItemOwned;
      const wrap = function (item) {
        if (this && this.inventory) window.__smmInv = this.inventory;
        return orig.apply(this, arguments) || !!W.__smmOwnAll;
      };
      wrap.__smmWrap = true;
      acc.isItemOwned = wrap;
      W.__smmBridge.patched = true;
    } catch (e) {
      console.warn('[Neonix] parche de propiedad', e);
    }
  }, 500);

  // Aviso de desafío completado: la sombra va en la tarjeta visible, no en su contenedor (que es más grande)
  {
    const st = document.createElement('style');
    st.textContent =
      'html body #notificationPopup#notificationPopup{box-shadow:none !important}' +
      'html body #notificationPopup#notificationPopup .notify-group{box-shadow:0 8px 24px rgba(var(--smm-shadow,0,0,0),.35) !important}';
    // Popup VIP: su contenedor no coincide con el arte, así que sin sombra de caja; la sombra sigue la forma del fondo
    st.textContent +=
      'html body #subStorePopup#subStorePopup{box-shadow:none !important;overflow:visible !important}' +
      'html body #subStorePopup#subStorePopup .vip-club-background{box-shadow:none !important;filter:drop-shadow(0 8px 18px rgba(var(--smm-shadow,0,0,0),.4)) !important}';
    (document.head || document.documentElement).appendChild(st);
  }
  const DEFAULT_POPUP_SELECTOR = '#chicknWinner';
  const HISTORY_KEY = 'chwTierLog_v1';
  const SETTINGS_KEY = 'chwTierSettings_v2';
  const OLD_SETTINGS_KEY = 'chwTierSettings_v1';
  const TIERS = {
    1: { name: 'Fresh', eggs: 50, rate: '25.3%', color: '#9aa4ad' },
    2: { name: 'Limited', eggs: 100, rate: '46.2%', color: '#4cc46a' },
    3: { name: 'Precious', eggs: 200, rate: '23.2%', color: '#4a9eff' },
    4: { name: 'Clutch', eggs: 500, rate: '3.6%', color: '#a86bff' },
    5: { name: 'Souvenir', eggs: 1000, rate: '1.5%', color: '#ff5fc8' },
    6: { name: 'Leggacy', eggs: 10000, rate: '0.13%', color: '#ff9f2e' },
    7: { name: 'Mythical', eggs: 100000, rate: '0.08%', color: '#ff4040' },
  };
  const EGGS_TO_TIER = { 50: 1, 100: 2, 200: 3, 500: 4, 1000: 5, 10000: 6, 100000: 7 };
  const I18N = {
    es: {
      title: "Tiers de Chick'n Winner",
      hotkey: '[H] mostrar/ocultar',
      modSound: 'Sonidos',
      sndOn: 'Activar reemplazo de sonidos',
      sndHead: 'Sonido de disparo de cada arma',
      sndWeapon: (n) => 'Sonido de ' + n,
      sndOriginal: 'Original',
      sndMute: 'Silencio',
      sndGrpWeapons: 'Sonido de otra arma',
      sndGrpFiles: 'Mis audios',
      sndGrpPremium: 'Sonidos premium',
      sndAddFile: '＋ Añadir mi audio…',
      sndPlay: 'Probar',
      sndVol: 'Volumen de los sonidos cambiados',
      sndMapMissing:
        'El mapa de sonidos aún no se cargó. Si no carga solo, abre «Dirección del mapa de sonidos (JSON)».',
      sndAdvanced: 'Premium',
      sndPremiumNote: 'Los sonidos premium solo suenan si llevas esa skin equipada.',
      sndPremiumOf: 'Premium',
      sndOtherRules: 'Otras reglas activas',
      sndHidden: (n) => '+ ' + n + ' regla(s) premium activa(s)',
      sndDiag: 'Registro de sonidos',
      sndMap: 'Mapa de sonidos',
      sndLoaded: 'cargado',
      sndNotLoaded: 'no cargado',
      sndDetected: 'detectados',
      sndLast: 'Últimos sonidos detectados',
      sndOther: 'otros jugadores',
      sndNone: 'Dispara o juega algo para ver aquí lo que suena.',
      sndMapUrl: 'Dirección del mapa de sonidos (JSON)',
      sndReload: 'Recargar',
      sndNoPreview: 'Para oír el sonido original, antes tiene que sonar algo en el juego.',
      sndFileBig: 'Archivo muy grande (máx. 4 MB).',
      sndFileLong: 'Audio muy largo (máx. 20 s).',
      sndFileBad: 'No se pudo leer ese audio.',
      sndNote:
        'Solo cambia lo que oyes tú, y el volumen máximo es 100%. Los sonidos con efecto de posición (otros jugadores) no se tocan.',
      emojiList: 'Decodificar lista de jugadores y otros textos (revisión continua)',
      modCount: 'Contador de inventario',
      countOn: 'Mostrar contador junto al nombre del inventario',
      countTotal: 'Mostrar total de la wiki (n/total)',
      countHint: 'Se aplica al instante',
      modEmoji: 'Emojis en nombres',
      emojiOn: 'Mostrar emojis en lugar de &#...',
      emojiPreview: 'Vista previa en el campo del nombre',
      emojiCanvas: 'Decodificar también el texto dibujado (nombres en partida)',
      emojiPreviewLabel: 'Vista previa',
      emojiTool: 'Convertidor a código',
      emojiPlaceholder: 'Escribe o pega emojis…',
      emojiCopy: 'Copiar',
      emojiCopied: '¡Copiado!',
      emojiChars: 'caracteres',
      emojiNote: 'Cada emoji ocupa unos 9 caracteres en código y el juego puede limitar el largo del nombre.',
      catUi: 'Interfaz',
      catColor: 'Color',
      catEmoji: 'Emojis y nombres',
      catInv: 'Inventario',
      catAudio: 'Sonido',
      modSoft: 'UI suave',
      softOn: 'Activar UI suave',
      softRadius: 'Curvatura de esquinas',
      softButtons: 'Botones suaves (brillo y bisel suave)',
      softShadows: 'Sombras suaves',
      softMotion: 'Transiciones y aparición suave de ventanas',
      softScroll: 'Barras de desplazamiento redondeadas',
      softOwn: 'Redondear también las ventanas de Shell Mod',
      softFit: 'Ajustar fondos internos a las esquinas',
      softClip: 'Recortar lo que sobresalga de las esquinas',
      softReset: 'Restablecer',
      softHint: 'Se aplica al instante',
      menuTitle: 'Neonix',
      catChw: "Chick'n Winner",
      modChw: "Chick'n Winner: tiers y registro",
      close: 'Cerrar',
      autoShow: 'Abrir la ventana al ganar un premio',
      maxHistory: 'Registros por historial',
      debug: 'Modo depuración (consola)',
      popupSel: 'Selector de la ventana del juego',
      selHint: 'Cámbialo solo si el juego modifica su HTML',
      resetSel: 'Restablecer',
      resetAll: 'Restablecer ajustes',
      secAdvanced: 'Avanzado',
      items: 'Objetos',
      eggs: 'Huevos',
      saveEggs: 'Guardar huevos en el historial',
      hideTier: 'Ocultar tier hasta abrir el huevo',
      hiddenTier: 'Tier oculto',
      hiddenInfo: 'Se mostrará al abrir el huevo o al cerrar con la X',
      tabMain: 'Principal',
      lastPrize: 'Último premio',
      noneYet: 'Aún no has ganado nada',
      rateInfo: (rate, eggs) => 'Probabilidad aprox. del tier: ' + rate + ' · Equivale a ' + eggs + ' huevos',
      eggPrize: 'Premio en huevos (también sale si ya tenías el objeto)',
      unknownTier: 'Tier desconocido',
      unknownInfo: 'Este objeto no está en la lista de la wiki',
      settings: 'Configuración',
      language: 'Idioma',
      showInGame: "Mostrar tier dentro de Chick'n Winner",
      tiersToShow: 'Tiers a mostrar',
      history: 'Historial',
      noRecords: 'Sin registros',
      clear: 'Limpiar historial',
      records: 'registros',
      chance: 'Probabilidad',
      eggsUnit: 'huevos',
    },
    en: {
      title: "Chick'n Winner Tiers",
      hotkey: '[H] show/hide',
      modSound: 'Sounds',
      sndOn: 'Enable sound replacement',
      sndHead: 'Firing sound of each weapon',
      sndWeapon: (n) => n + ' sound',
      sndOriginal: 'Original',
      sndMute: 'Silence',
      sndGrpWeapons: 'Another weapon’s sound',
      sndGrpFiles: 'My audio files',
      sndGrpPremium: 'Premium sounds',
      sndAddFile: '＋ Add my audio…',
      sndPlay: 'Preview',
      sndVol: 'Volume of changed sounds',
      sndMapMissing:
        'The sound map hasn’t loaded yet. If it doesn’t load by itself, open “Sound map URL (JSON)”.',
      sndAdvanced: 'Premium',
      sndPremiumNote: 'Premium sounds only play if you have that skin equipped.',
      sndPremiumOf: 'Premium',
      sndOtherRules: 'Other active rules',
      sndHidden: (n) => '+ ' + n + ' premium rule(s) active',
      sndDiag: 'Sound log',
      sndMap: 'Sound map',
      sndLoaded: 'loaded',
      sndNotLoaded: 'not loaded',
      sndDetected: 'detected',
      sndLast: 'Last detected sounds',
      sndOther: 'other players',
      sndNone: 'Shoot or play something to see what sounds here.',
      sndMapUrl: 'Sound map URL (JSON)',
      sndReload: 'Reload',
      sndNoPreview: 'To hear the original sound, something has to play in the game first.',
      sndFileBig: 'File too big (max 4 MB).',
      sndFileLong: 'Audio too long (max 20 s).',
      sndFileBad: 'Could not read that audio.',
      sndNote:
        'Only changes what you hear, and max volume is 100%. Sounds with a positional effect (other players) are left alone.',
      emojiList: 'Decode player list & other text (continuous check)',
      modCount: 'Inventory counter',
      countOn: 'Show counter next to the inventory title',
      countTotal: 'Show wiki total (n/total)',
      countHint: 'Applies instantly',
      modEmoji: 'Emoji names',
      emojiOn: 'Show emojis instead of &#...',
      emojiPreview: 'Preview on the name field',
      emojiCanvas: 'Also decode drawn text (in-game names)',
      emojiPreviewLabel: 'Preview',
      emojiTool: 'Code converter',
      emojiPlaceholder: 'Type or paste emojis…',
      emojiCopy: 'Copy',
      emojiCopied: 'Copied!',
      emojiChars: 'characters',
      emojiNote: 'Each emoji takes about 9 characters as code, and the game may limit the name length.',
      catUi: 'Interface',
      catColor: 'Color',
      catEmoji: 'Emojis & names',
      catInv: 'Inventory',
      catAudio: 'Sound',
      modSoft: 'Soft UI',
      softOn: 'Enable soft UI',
      softRadius: 'Corner radius',
      softButtons: 'Soft buttons (hover glow, softer bevel)',
      softShadows: 'Soft shadows',
      softMotion: 'Smooth transitions & window fade-in',
      softScroll: 'Rounded scrollbars',
      softOwn: 'Also round Shell Mod windows',
      softFit: 'Fit inner backgrounds to the corners',
      softClip: 'Clip anything poking out of the corners',
      softReset: 'Reset',
      softHint: 'Applies instantly',
      menuTitle: 'Neonix',
      catChw: "Chick'n Winner",
      modChw: "Chick'n Winner tier viewer & log",
      close: 'Close',
      autoShow: 'Open the window when a prize is won',
      maxHistory: 'Entries per history',
      debug: 'Debug mode (console)',
      popupSel: 'Game window selector',
      selHint: 'Change it only if the game changes its HTML',
      resetSel: 'Reset',
      resetAll: 'Reset settings',
      secAdvanced: 'Advanced',
      items: 'Items',
      eggs: 'Eggs',
      saveEggs: 'Save egg prizes in history',
      hideTier: 'Hide tier until the egg is opened',
      hiddenTier: 'Tier hidden',
      hiddenInfo: 'Shown once the egg is opened or when you close with the X',
      tabMain: 'Main',
      lastPrize: 'Last prize',
      noneYet: "You haven't won anything yet",
      rateInfo: (rate, eggs) => 'Approx. tier chance: ' + rate + ' · Worth ' + eggs + ' eggs',
      eggPrize: 'Egg prize (also given if you already own the item)',
      unknownTier: 'Unknown tier',
      unknownInfo: "This item isn't in the wiki list",
      settings: 'Settings',
      language: 'Language',
      showInGame: "Show tier inside Chick'n Winner",
      tiersToShow: 'Tiers to show',
      history: 'History',
      noRecords: 'No records',
      clear: 'Clear history',
      records: 'records',
      chance: 'Chance',
      eggsUnit: 'eggs',
    },
  };
  const defaultEmoji = () => ({ on: false, preview: true, canvas: true, list: true });
  const defaultCount = () => ({ on: true, total: true });
  const defaultSound = () => ({ on: true, rules: [], files: [], mapUrl: '', vol: 100, adv: false, sec: {} });
  const defaultSoft = () => ({
    on: false,
    radius: 14,
    buttons: true,
    shadows: true,
    motion: true,
    scrollbars: true,
    own: true,
    fit: true,
    clip: true,
    clipAll: false,
  });
  const defaultMiss = () => ({ on: true });
  const defaultGen = () => ({ text: '', deco: 'none' });
  const defaultLogo = () => ({
    menuOn: true,
    menuSize: 70,
    menuX: 7,
    menuY: 0,
    menuGlow: 100,
    infoOn: true,
    infoSize: 600,
    infoX: 1,
    infoY: 0,
    infoGlow: 200,
    sideOn: true,
    sideSize: 130,
    sideX: 1,
    sideY: 3,
    sideGlow: 200,
    xOn: true,
    xSize: 34,
  });
  const defaultTheme = () => ({ on: true, colors: {}, imgs: {}, name: '' });
  const defaultEmote = () => ({
    on: false,
    direct: false,
    menuKey: '|',
    secs: 3,
    slots: [
      { key: '1', emoji: '🤑' },
      { key: '2', emoji: '💀' },
      { key: '3', emoji: '👍' },
      { key: '4', emoji: '🤡' },
      { key: '5', emoji: '👀' },
    ],
  });
  const defaultNames = () => ({
    on: false,
    silver: true,
    gold: true,
    shine: true,
    me: true,
    adv: false,
    rgb: { r: 80, g: 200, b: 255 },
    rowSel: '.playerSlot',
    nameSel: '.playerSlot--name, [class*="playerSlot--name"]',
    vipSel: '[class*="vip" i], img[src*="vip" i], img[src*="egg" i]',
    meSel: '[class*="playerSlot--me"], [class*="is-me"]',
  });
  function loadSettings() {
    const s = {
      lang: 'en',
      corner: true,
      hideTier: true,
      saveEggs: true,
      histView: 'items',
      autoShow: true,
      maxHistory: 20,
      debug: false,
      popupSelector: DEFAULT_POPUP_SELECTOR,
      tiers: {},
      histOpen: true,
      menu: {
        open: true,
        x: 20,
        y: 120,
        collapsed: {},
        mods: { chw: false, soft: false, emoji: false, count: false, sound: false, recolor: false },
        pos: {},
      },
      soft: defaultSoft(),
      emoji: defaultEmoji(),
      count: defaultCount(),
      sound: defaultSound(),
      names: defaultNames(),
      miss: defaultMiss(),
      emote: defaultEmote(),
      theme: defaultTheme(),
      gen: defaultGen(),
      logo: defaultLogo(),
    };
    for (let i = 1; i <= 7; i++) s.tiers[i] = true;
    try {
      let raw = localStorage.getItem(SETTINGS_KEY);
      let migrated = false;
      if (!raw) {
        raw = localStorage.getItem(OLD_SETTINGS_KEY);
        migrated = true;
      }
      const r = JSON.parse(raw);
      if (r && typeof r === 'object') {
        if (!migrated && (r.lang === 'es' || r.lang === 'en')) s.lang = r.lang;
        if (typeof r.corner === 'boolean') s.corner = r.corner;
        if (typeof r.hideTier === 'boolean') s.hideTier = r.hideTier;
        if (typeof r.saveEggs === 'boolean') s.saveEggs = r.saveEggs;
        if (r.histView === 'items' || r.histView === 'eggs') s.histView = r.histView;
        if (typeof r.autoShow === 'boolean') s.autoShow = r.autoShow;
        if (typeof r.debug === 'boolean') s.debug = r.debug;
        if (typeof r.maxHistory === 'number' && r.maxHistory >= 5 && r.maxHistory <= 100)
          s.maxHistory = Math.round(r.maxHistory);
        if (typeof r.popupSelector === 'string' && r.popupSelector.trim())
          s.popupSelector = r.popupSelector.trim();
        if (typeof r.histOpen === 'boolean') s.histOpen = r.histOpen;
        if (r.emoji && typeof r.emoji === 'object') {
          ['on', 'preview', 'canvas', 'list'].forEach((k) => {
            if (typeof r.emoji[k] === 'boolean') s.emoji[k] = r.emoji[k];
          });
        }
        if (r.sound && typeof r.sound === 'object') {
          if (typeof r.sound.on === 'boolean') s.sound.on = r.sound.on;
          if (typeof r.sound.mapUrl === 'string') s.sound.mapUrl = r.sound.mapUrl.slice(0, 300);
          if (typeof r.sound.adv === 'boolean') s.sound.adv = r.sound.adv;
          if (r.sound.sec && typeof r.sound.sec === 'object') {
            ['weapons', 'others', 'log', 'map'].forEach((k) => {
              if (typeof r.sound.sec[k] === 'boolean') s.sound.sec[k] = r.sound.sec[k];
            });
          }
          if (typeof r.sound.vol === 'number' && r.sound.vol >= 0 && r.sound.vol <= 100)
            s.sound.vol = Math.round(r.sound.vol);
          if (Array.isArray(r.sound.files)) {
            s.sound.files = r.sound.files
              .filter((f) => f && typeof f.id === 'string' && typeof f.name === 'string')
              .slice(0, 20);
          }
          if (Array.isArray(r.sound.rules)) {
            s.sound.rules = r.sound.rules
              .filter(
                (x) =>
                  x &&
                  typeof x.from === 'string' &&
                  typeof x.to === 'string' &&
                  (x.kind === 'game' || x.kind === 'file' || x.kind === 'mute'),
              )
              .slice(0, 60)
              .map((x) => ({
                id: String(x.id || x.from),
                from: x.from,
                kind: x.kind,
                to: x.to,
                sp: !!x.sp,
                vol: typeof x.vol === 'number' && x.vol >= 0 && x.vol <= 1 ? x.vol : 1,
              }));
          }
        }
        if (r.count && typeof r.count === 'object') {
          ['on', 'total'].forEach((k) => {
            if (typeof r.count[k] === 'boolean') s.count[k] = r.count[k];
          });
        }
        if (r.gen && typeof r.gen === 'object') {
          if (typeof r.gen.text === 'string') s.gen.text = r.gen.text.slice(0, 40);
          if (typeof r.gen.deco === 'string' && /^\w{1,10}$/.test(r.gen.deco)) s.gen.deco = r.gen.deco;
        }
        if (r.theme && typeof r.theme === 'object') {
          const rt = r.theme;
          if (typeof rt.on === 'boolean') s.theme.on = rt.on;
          if (typeof rt.name === 'string') s.theme.name = rt.name.slice(0, 40);
          if (rt.colors && typeof rt.colors === 'object') {
            Object.keys(rt.colors)
              .slice(0, 80)
              .forEach((k) => {
                const v = rt.colors[k];
                if (/^\w{1,12}$/.test(k) && typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v))
                  s.theme.colors[k] = v;
              });
          }
          if (rt.imgs && typeof rt.imgs === 'object') {
            Object.keys(rt.imgs)
              .slice(0, 20)
              .forEach((k) => {
                if (/^\w{1,12}$/.test(k) && rt.imgs[k] === true) s.theme.imgs[k] = true;
              });
          }
        }
        if (r.emote && typeof r.emote === 'object') {
          const re = r.emote;
          ['on', 'direct'].forEach((k) => {
            if (typeof re[k] === 'boolean') s.emote[k] = re[k];
          });
          if (typeof re.menuKey === 'string' && re.menuKey.length >= 1 && re.menuKey.length <= 12)
            s.emote.menuKey = re.menuKey;
          if (typeof re.secs === 'number' && re.secs >= 1 && re.secs <= 10)
            s.emote.secs = Math.round(re.secs);
          if (Array.isArray(re.slots)) {
            s.emote.slots = re.slots
              .filter((x) => x && typeof x.key === 'string' && typeof x.emoji === 'string')
              .slice(0, 9)
              .map((x) => ({ key: x.key.slice(0, 12), emoji: x.emoji.slice(0, 12) }));
          }
        }
        if (r.miss && typeof r.miss === 'object') {
          ['on'].forEach((k) => {
            if (typeof r.miss[k] === 'boolean') s.miss[k] = r.miss[k];
          });
        }
        if (r.names && typeof r.names === 'object') {
          const rn = r.names;
          ['on', 'silver', 'gold', 'shine', 'me', 'adv'].forEach((k) => {
            if (typeof rn[k] === 'boolean') s.names[k] = rn[k];
          });
          if (rn.rgb && typeof rn.rgb === 'object') {
            ['r', 'g', 'b'].forEach((k) => {
              const v = rn.rgb[k];
              if (typeof v === 'number' && v >= 0 && v <= 255) s.names.rgb[k] = Math.round(v);
            });
          }
          ['rowSel', 'nameSel', 'vipSel', 'meSel'].forEach((k) => {
            if (typeof rn[k] === 'string' && rn[k].trim()) s.names[k] = rn[k].trim().slice(0, 200);
          });
        }
        if (r.soft && typeof r.soft === 'object') {
          ['on', 'buttons', 'shadows', 'motion', 'scrollbars', 'own', 'fit', 'clip', 'clipAll'].forEach(
            (k) => {
              if (typeof r.soft[k] === 'boolean') s.soft[k] = r.soft[k];
            },
          );
          if (typeof r.soft.radius === 'number' && r.soft.radius >= 0 && r.soft.radius <= 28)
            s.soft.radius = Math.round(r.soft.radius);
        }
        if (r.menu && typeof r.menu === 'object') {
          if (r.menu.pos && typeof r.menu.pos === 'object') s.menu.pos = r.menu.pos;
          if (typeof r.menu.open === 'boolean') s.menu.open = r.menu.open;
          if (typeof r.menu.x === 'number') s.menu.x = r.menu.x;
          if (typeof r.menu.y === 'number') s.menu.y = r.menu.y;
          if (r.menu.collapsed && typeof r.menu.collapsed === 'object') s.menu.collapsed = r.menu.collapsed;
          if (r.menu.mods && typeof r.menu.mods === 'object')
            s.menu.mods = Object.assign(s.menu.mods, r.menu.mods);
        }
        if (r.tiers)
          for (let i = 1; i <= 7; i++) if (typeof r.tiers[i] === 'boolean') s.tiers[i] = r.tiers[i];
      }
    } catch (e) {}
    return s;
  }
  let settings = loadSettings();
  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {}
  }
  const t = (k) => I18N[settings.lang][k];
  const MODULES = [];
  function registerModule(m) {
    MODULES.push(m);
  }
  const ITEM_LIST = [
    'Sandcastle Hat|1',
    'Scary Balloon Hat|1',
    'Glasses|1',
    'Golden Egg Trophy|1',
    '30/30 Hat|1',
    'Train Conductor|2',
    'Skull Hat|3',
    'Blue & Yellow Toque|3',
    'Orange Toxic Bandana|2',
    'Gravy Hat|2',
    'Beret|2',
    'JWBerry 3D Glasses|3',
    'Tactical Vest|4',
    'Drenched Bros|1',
    'Photobooth Crown|2',
    'Bugs Hair|3',
    'Star Bandana|2',
    'Beehive Hat|1',
    'Happy Bear Hat|1',
    'Piano Hat|4',
    'Bronze Skull Hat|4',
    'BBEgg Hat|5',
    'Wero Viking Hair|3',
    'Silver Chicken Skull Hat|5',
    'Android Hat|3',
    'Surgical Mask Smile|4',
    'Gold Skull Hat|6',
    'Frisbee Damage Hat|4',
    'Bronze Chicken Skull Hat|4',
    'Silver Skull Hat|5',
    'Gelatinous Cube Hat|4',
    'Dollar Sign Glasses|4',
    'Scavenger Hunt Hat|6',
    'Slashy Camp Mask|5',
    'The Cybercluck|5',
    'Gold Chicken Skull Hat|6',
    'Albino Book Hat|6',
    'Pigtails Hair|2',
    'Discord Dev Day Crown|6',
    'Jason Mask|6',
    'Mmm Donut Hat|6',
    'Chef Hat|6',
    'Definitely not Egg|6',
    "Nate's Noodly Appendages Stamp|1",
    'Bacon Bacon Stamp|1',
    'Tyrant Stamp|2',
    'Trophy #1 Stamp|3',
    'GoE Sigil - Squid Stamp|3',
    'Mecha-Nate Suckerguy Stamp|3',
    'Pixel Heart Stamp|5',
    'Mecha-Nate Bottle Stamp|2',
    'Polarized Moon Stamp|2',
    'Mecha-Nate Squaree Stamp|4',
    'Cut Diamond Stamp|1',
    'Griffin Chin Stamp|5',
    'RAWR Stamp|3',
    'Pixel Deal With It Sunglasses Stamp|4',
    'Hazmatt POG Stamp|4',
    'Game Of The Year Stamp|3',
    'Mecha-Nate Down Stamp|3',
    'Ganbaru Okan Stamp|5',
    'The Jaw Stamp|5',
    'Mecha-Nate Moai Stamp|7',
    'Biggest Mouth Stamp|5',
    'No Trying Stamp|6',
    'Mecha-Nate Up Stamp|6',
    'Mecha-Nate Gurfield Stamp|6',
    'Mecha-Nate Creep Stamp|7',
    'Mecha-Eggk-47|2',
    'Flame Eggk-47|7',
    'Albino Eggk-47|7',
    'BWD Fan-art Scrambler|3',
    'Mecha-Scrambler|4',
    'Green Snake Scrambler|6',
    'Mecha-Free Ranger|3',
    'Rainbow Free Ranger|2',
    'lifeofnurse Free Ranger|5',
    'Flame Free Ranger|7',
    'Buck Rogers Free Ranger|7',
    'Eggpire RPEGG|4',
    'Buck Rogers RPEGG|7',
    'Flame RPEGG|7',
    'Car Whipper|2',
    'Flame Whipper|7',
    'Farm Crackshot|2',
    'Wooden Grove Crackshot|5',
    'Pencil Tri-Hard|3',
    'Albino Snake Tri-Hard|7',
    'Buck Rogers Tri-Hard|7',
    'Mecha-Cluck 9mm|1',
    'Steampunk Cluck 9mm|1',
    'Raid Land Cluck 9mm|6',
    'Buck Rogers Cluck 9mm|6',
    'Apple Grenade|1',
    'Nuke Zone Grenade|1',
    'Country Singer Grenade|4',
    'Red Shell Grenade|4',
    'Buck Rogers Grenade|7',
    'Eggflation Whisk|5',
    'Mecha-Hammer|5',
    'Medieval Key Melee|5',
    'Buck Rogers Melee|7',
    'Albino Snake Melee|7',
  ];
  const norm = (s) =>
    String(s)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
  const ITEM_TIERS = {};
  ITEM_LIST.forEach((e) => {
    const i = e.lastIndexOf('|');
    ITEM_TIERS[norm(e.slice(0, i))] = parseInt(e.slice(i + 1), 10);
  });
  function lookupTier(name) {
    const key = norm(name);
    if (ITEM_TIERS[key]) return ITEM_TIERS[key];
    if (key.length >= 6) {
      for (const k in ITEM_TIERS) {
        if (k.includes(key) || key.includes(k)) return ITEM_TIERS[k];
      }
    }
    return null;
  }
  function nameForItem(id) {
    try {
      const item = W.extern.catalog.findItemById(id);
      if (item) {
        const n = item.name || item.item_name || item.itemName || item.title;
        if (n) return n;
      }
    } catch (e) {}
    return 'Item #' + id;
  }
  settings.debug = false; // MENSAJES DE CONSOLA: cambia a true para activarlos
  const log = (...a) => settings.debug && console.log('[CHW Tier]', ...a);
  function getPopup() {
    try {
      return document.querySelector(settings.popupSelector || DEFAULT_POPUP_SELECTOR);
    } catch (e) {
      return null;
    }
  }
  // Enlace a la wiki dentro del popup de Chick'n Winner (se repone si el juego lo redibuja)
  setInterval(() => {
    const pop = document.querySelector(DEFAULT_POPUP_SELECTOR);
    if (!pop) return;
    let a = pop.querySelector('.smm-chw-wiki');
    if (!a) {
      a = document.createElement('a');
      a.className = 'smm-chw-wiki';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.href = "https://shellshockers.fandom.com/wiki/Chick'n_Winner";
      a.style.cssText =
        'display:block;text-align:center;margin:8px 0;font-weight:700;color:#fff;text-decoration:underline;text-shadow:0 1px 2px rgba(0,0,0,.8);';
      a.addEventListener('click', (e) => e.stopPropagation());
      pop.appendChild(a);
    }
    const label = settings.lang === 'es' ? "Todo sobre Chick'n Winner" : "All about Chick'n Winner";
    if (a.textContent !== label) a.textContent = label;
  }, 1000);
  function loadHistory() {
    try {
      const r = JSON.parse(localStorage.getItem(HISTORY_KEY));
      if (Array.isArray(r)) {
        r.forEach((e) => {
          e.pending = false;
        });
        return r;
      }
    } catch (e) {}
    return [];
  }
  let history = loadHistory();
  function saveHistory() {
    let nItems = 0,
      nEggs = 0;
    const kept = [];
    for (let i = history.length - 1; i >= 0; i--) {
      const e = history[i];
      if (e.kind === 'egg') {
        if (nEggs++ < settings.maxHistory) kept.push(e);
      } else {
        if (nItems++ < settings.maxHistory) kept.push(e);
      }
    }
    history = kept.reverse();
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch (e) {}
  }
  const isHidden = (e) => !!(e && e.pending && settings.hideTier);
  function entryLabel(e) {
    if (isHidden(e)) return '???';
    if (e.kind === 'egg' && typeof e.eggs === 'number') return e.eggs.toLocaleString() + ' ' + t('eggsUnit');
    return e.label;
  }
  const style = document.createElement('style');
  style.textContent = ` .cwt-win * { box-sizing:border-box; margin:0; padding:0; } .cwt-win { position:fixed; top:120px; right:20px; z-index:2147483646; width:290px; font-family:'Segoe UI',Arial,sans-serif; background:#1b1b1b; color:#ddd; border:1px solid #111; box-shadow:4px 4px 0 #000, 0 0 0 1px #333; user-select:none; display:block; overflow:hidden; } .cwt-win .cwt-title { background:#2a2a2a; padding:6px 10px; display:flex; align-items:center; justify-content:space-between; cursor:move; border-bottom:1px solid #111; font-size:12px; font-weight:700; letter-spacing:.5px; } .cwt-win .cwt-title small { color:#666; font-size:10px; font-weight:600; } .cwt-win .cwt-x { background:transparent; border:none; color:#888; font-size:12px; cursor:pointer; padding:0 2px; } .cwt-win .cwt-x:hover { color:#ff5f57; } .cwt-win .cwt-tabs { display:flex; background:#222; border-bottom:1px solid #111; } .cwt-win .cwt-tab { flex:1; padding:6px 0; text-align:center; font-size:10px; font-weight:700; letter-spacing:.8px; text-transform:uppercase; color:#666; background:transparent; border:none; border-bottom:2px solid transparent; cursor:pointer; } .cwt-win .cwt-tab.active { color:#fff; border-bottom-color:#4a9eff; } .cwt-win .cwt-tab:hover:not(.active) { color:#aaa; } .cwt-win .cwt-section { padding:4px 10px; background:#252525; border-top:1px solid #111; border-bottom:1px solid #111; font-size:10px; font-weight:700; color:#4a9eff; letter-spacing:.8px; text-transform:uppercase; display:flex; align-items:center; justify-content:space-between; } .cwt-win .cwt-section.click { cursor:pointer; } .cwt-win .cwt-section.click:hover { background:#2d2d2d; } .cwt-win .cwt-section .cwt-count { color:#555; font-weight:600; } .cwt-win .cwt-last { padding:12px 10px; text-align:center; } .cwt-win .cwt-last-empty { color:#555; font-size:11px; letter-spacing:1px; text-transform:uppercase; padding:6px 0; } .cwt-win .cwt-name { font-size:15px; font-weight:700; color:#fff; word-break:break-word; } .cwt-win .cwt-badge { display:inline-block; margin-top:8px; padding:3px 12px; border-radius:2px; font-size:12px; font-weight:800; letter-spacing:.8px; text-transform:uppercase; color:#111; } .cwt-win .cwt-info { margin-top:7px; font-size:10px; color:#888; } .cwt-win .cwt-hist { max-height:180px; overflow-y:auto; } .cwt-win .cwt-scroll { max-height:340px; overflow-y:auto; } .cwt-win .cwt-scroll::-webkit-scrollbar { width:3px; } .cwt-win .cwt-scroll::-webkit-scrollbar-thumb { background:#4a9eff; } .cwt-win .cwt-input { width:100%; margin-top:4px; background:#141414; color:#ddd; border:1px solid #444; padding:4px 6px; font-size:11px; border-radius:2px; user-select:text; outline:none; } .cwt-win .cwt-input:focus { border-color:#4a9eff; } .cwt-win .cwt-hist::-webkit-scrollbar { width:3px; } .cwt-win .cwt-hist::-webkit-scrollbar-thumb { background:#4a9eff; } .cwt-win .cwt-row { display:flex; align-items:center; justify-content:space-between; gap:6px; padding:4px 10px; border-bottom:1px solid #1e1e1e; font-size:11px; } .cwt-win .cwt-hist .cwt-row:nth-child(even) { background:#1e1e1e; } .cwt-win .cwt-row-name { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .cwt-win .cwt-row-tier { font-size:10px; font-weight:800; white-space:nowrap; } .cwt-win .cwt-footer { display:flex; align-items:center; justify-content:space-between; padding:5px 8px; background:#222; border-top:1px solid #111; } .cwt-win .cwt-btn { background:#2a2a2a; color:#bbb; border:1px solid #444; padding:3px 8px; border-radius:2px; font-size:9px; font-weight:700; cursor:pointer; letter-spacing:.5px; text-transform:uppercase; } .cwt-win .cwt-btn:hover { background:#4a9eff; color:#fff; border-color:#4a9eff; } .cwt-win .cwt-btn.active { background:#4a9eff; color:#fff; border-color:#4a9eff; } .cwt-win .cwt-hint { font-size:9px; color:#555; letter-spacing:.5px; text-transform:uppercase; } .cwt-win .cwt-label { font-size:11px; color:#bbb; } .cwt-win .cwt-cfg-row { cursor:default; } .cwt-win .cwt-btns { display:flex; gap:4px; } .cwt-win .cwt-check { width:14px; height:14px; border:1px solid #555; background:#1b1b1b; border-radius:2px; cursor:pointer; display:flex; align-items:center; justify-content:center; flex-shrink:0; } .cwt-win .cwt-check.on { background:#4a9eff; border-color:#4a9eff; } .cwt-win .cwt-check.on::after { content:'✓'; color:#fff; font-size:10px; font-weight:900; line-height:1; } .cwt-win .cwt-chips { display:flex; gap:4px; padding:4px 10px 8px; } .cwt-win .cwt-chips.disabled { opacity:.35; pointer-events:none; } .cwt-win .cwt-chip { flex:1; text-align:center; padding:4px 0; font-size:11px; font-weight:800; border:1px solid #444; border-radius:2px; cursor:pointer; color:#555; background:#1b1b1b; } .cwt-win .cwt-chip.on { color:#111; } .cwt-win .cwt-chips-label { padding:4px 10px 0; font-size:10px; color:#777; text-transform:uppercase; letter-spacing:.5px; } #cwt-corner { position:fixed; left:16px; bottom:16px; z-index:2147483645; font-family:'Segoe UI',Arial,sans-serif; pointer-events:none; padding:8px 14px; background:rgba(20,20,20,.88); border:1px solid #333; border-left:4px solid #4a9eff; box-shadow:0 4px 16px rgba(0,0,0,.6); display:none; max-width:320px; } #cwt-corner .cwt-c-name { font-size:12px; font-weight:600; color:#ddd; word-break:break-word; } #cwt-corner .cwt-c-tier { font-size:18px; font-weight:800; letter-spacing:.6px; text-transform:uppercase; margin-top:2px; } #cwt-corner .cwt-c-q { font-size:40px; font-weight:900; color:#fff; line-height:1; text-align:center; padding:0 8px; } #cwt-corner .cwt-c-rate { font-size:12px; font-weight:600; color:#bbb; margin-top:2px; } `;
  (document.head || document.documentElement).appendChild(style);
  let win = null,
    body = null;
  let currentEntry = null;
  function setVisible(v) {
    if (v) {
      settings.menu.open = true;
      saveSettings();
      setMenuDisplay();
    }
    WINS.chw.set(v);
  }
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };
  function sectionHeader(label, openKey, countText) {
    const h = el('div', 'cwt-section');
    const left = el('span', '', (settings[openKey] ? '▾ ' : '▸ ') + label);
    h.appendChild(left);
    if (countText) h.appendChild(el('span', 'cwt-count', countText));
    h.classList.add('click');
    h.onclick = () => {
      settings[openKey] = !settings[openKey];
      saveSettings();
      renderAll();
    };
    return h;
  }
  function tierBadge(tier) {
    const b = el('div', 'cwt-badge', 'Tier ' + tier + ' · ' + TIERS[tier].name);
    b.style.background = TIERS[tier].color;
    return b;
  }
  function cwtShell() {
    const d = el('div', 'cwt-win');
    d.style.cssText =
      'position:static;width:auto;box-shadow:none;border:none;background:transparent;display:block';
    return d;
  }
  function buildWindow() {
    if (win) return;
    win = cwtShell();
    body = el('div');
    win.appendChild(body);
    renderAll();
  }
  function fillLast(box, last) {
    box.innerHTML = '';
    if (!last) {
      box.appendChild(el('div', 'cwt-last-empty', t('noneYet')));
      return;
    }
    box.appendChild(
      el(
        'div',
        'cwt-name',
        (isHidden(last) ? '🎁 ' : last.kind === 'egg' ? '🥚 ' : '🎩 ') + entryLabel(last),
      ),
    );
    if (isHidden(last)) {
      const b = el('div', 'cwt-badge', t('hiddenTier'));
      b.style.background = '#555';
      b.style.color = '#ddd';
      box.appendChild(b);
      box.appendChild(el('div', 'cwt-info', t('hiddenInfo')));
      return;
    }
    if (last.tier) {
      const tr = TIERS[last.tier];
      box.appendChild(tierBadge(last.tier));
      box.appendChild(el('div', 'cwt-info', t('rateInfo')(tr.rate, tr.eggs.toLocaleString())));
    } else {
      const b = el('div', 'cwt-badge', t('unknownTier'));
      b.style.background = '#555';
      b.style.color = '#ddd';
      box.appendChild(b);
      box.appendChild(el('div', 'cwt-info', t('unknownInfo')));
    }
    if (last.kind === 'egg') box.appendChild(el('div', 'cwt-info', t('eggPrize')));
  }
  function renderSettings() {
    const wrap = el('div', 'cwt-scroll');
    const langRow = el('div', 'cwt-row cwt-cfg-row');
    langRow.appendChild(el('span', 'cwt-label', t('language')));
    const btns = el('div', 'cwt-btns');
    [
      ['en', 'EN'],
      ['es', 'ES'],
    ].forEach(([code, txt]) => {
      const b = el('button', 'cwt-btn' + (settings.lang === code ? ' active' : ''), txt);
      b.onclick = () => {
        settings.lang = code;
        saveSettings();
        renderAll();
        renderCorner();
        renderModules();
        renderMenu();
        exRender();
      };
      btns.appendChild(b);
    });
    langRow.appendChild(btns);
    wrap.appendChild(langRow);
    const cornerRow = el('div', 'cwt-row cwt-cfg-row');
    cornerRow.style.cursor = 'pointer';
    cornerRow.appendChild(el('span', 'cwt-label', t('showInGame')));
    cornerRow.appendChild(el('div', 'cwt-check' + (settings.corner ? ' on' : '')));
    cornerRow.onclick = () => {
      settings.corner = !settings.corner;
      saveSettings();
      renderAll();
    };
    wrap.appendChild(cornerRow);
    const hideRow = el('div', 'cwt-row cwt-cfg-row');
    hideRow.style.cursor = 'pointer';
    hideRow.appendChild(el('span', 'cwt-label', t('hideTier')));
    hideRow.appendChild(el('div', 'cwt-check' + (settings.hideTier ? ' on' : '')));
    hideRow.onclick = () => {
      settings.hideTier = !settings.hideTier;
      saveSettings();
      if (!settings.hideTier) revealAll();
      renderAll();
      renderCorner();
    };
    wrap.appendChild(hideRow);
    const eggRow = el('div', 'cwt-row cwt-cfg-row');
    eggRow.style.cursor = 'pointer';
    eggRow.appendChild(el('span', 'cwt-label', t('saveEggs')));
    eggRow.appendChild(el('div', 'cwt-check' + (settings.saveEggs ? ' on' : '')));
    eggRow.onclick = () => {
      settings.saveEggs = !settings.saveEggs;
      saveSettings();
      renderAll();
    };
    wrap.appendChild(eggRow);
    const autoRow = el('div', 'cwt-row cwt-cfg-row');
    autoRow.style.cursor = 'pointer';
    autoRow.appendChild(el('span', 'cwt-label', t('autoShow')));
    autoRow.appendChild(el('div', 'cwt-check' + (settings.autoShow ? ' on' : '')));
    autoRow.onclick = () => {
      settings.autoShow = !settings.autoShow;
      saveSettings();
      renderAll();
    };
    wrap.appendChild(autoRow);
    const maxRow = el('div', 'cwt-row cwt-cfg-row');
    maxRow.appendChild(el('span', 'cwt-label', t('maxHistory')));
    const stepper = el('div', 'cwt-btns');
    const minus = el('button', 'cwt-btn', '−');
    const val = el('span', 'cwt-label', String(settings.maxHistory));
    val.style.minWidth = '24px';
    val.style.textAlign = 'center';
    val.style.alignSelf = 'center';
    const plus = el('button', 'cwt-btn', '+');
    const stepMax = (d) => {
      settings.maxHistory = Math.max(5, Math.min(100, settings.maxHistory + d));
      saveSettings();
      saveHistory();
      renderAll();
    };
    minus.onclick = () => stepMax(-5);
    plus.onclick = () => stepMax(5);
    stepper.appendChild(minus);
    stepper.appendChild(val);
    stepper.appendChild(plus);
    maxRow.appendChild(stepper);
    wrap.appendChild(maxRow);
    wrap.appendChild(el('div', 'cwt-chips-label', t('tiersToShow')));
    const chips = el('div', 'cwt-chips' + (settings.corner ? '' : ' disabled'));
    for (let i = 1; i <= 7; i++) {
      const on = settings.tiers[i];
      const c = el('div', 'cwt-chip' + (on ? ' on' : ''), String(i));
      c.title = 'Tier ' + i + ' · ' + TIERS[i].name + ' (' + TIERS[i].rate + ')';
      if (on) {
        c.style.background = TIERS[i].color;
        c.style.borderColor = TIERS[i].color;
      }
      c.onclick = () => {
        settings.tiers[i] = !settings.tiers[i];
        saveSettings();
        renderAll();
      };
      chips.appendChild(c);
    }
    wrap.appendChild(chips);
    wrap.appendChild(el('div', 'cwt-section', t('secAdvanced')));
    const selBox = el('div');
    selBox.style.padding = '6px 10px';
    selBox.appendChild(el('div', 'cwt-label', t('popupSel')));
    const input = el('input', 'cwt-input');
    input.type = 'text';
    input.value = settings.popupSelector;
    input.spellcheck = false;
    input.onchange = () => {
      const v = input.value.trim() || DEFAULT_POPUP_SELECTOR;
      try {
        document.querySelector(v);
      } catch (err) {
        input.style.borderColor = '#ff4040';
        return;
      }
      input.style.borderColor = '';
      settings.popupSelector = v;
      saveSettings();
    };
    selBox.appendChild(input);
    const selFoot = el('div');
    selFoot.style.cssText =
      'display:flex;align-items:center;justify-content:space-between;margin-top:4px;gap:6px';
    selFoot.appendChild(el('span', 'cwt-hint', t('selHint')));
    const resetSel = el('button', 'cwt-btn', t('resetSel'));
    resetSel.onclick = () => {
      settings.popupSelector = DEFAULT_POPUP_SELECTOR;
      saveSettings();
      renderAll();
    };
    selFoot.appendChild(resetSel);
    selBox.appendChild(selFoot);
    wrap.appendChild(selBox);
    const resetBox = el('div', 'cwt-footer');
    const resetAll = el('button', 'cwt-btn', t('resetAll'));
    resetAll.onclick = () => {
      try {
        localStorage.removeItem('smmEmoteX_v1');
        EMX.chat = false;
        localStorage.removeItem(SETTINGS_KEY);
        localStorage.removeItem(OLD_SETTINGS_KEY);
      } catch (err) {}
      const acc = settings.menu.mods.acc;
      settings = loadSettings();
      settings.menu.mods.acc = acc;
      saveSettings();
      saveHistory();
      renderAll();
      renderCorner();
      applyMenuPos();
      setMenuDisplay();
      renderMenu();
      applySoft();
      renderModules();
      startEmoji();
      rebuildSoundRules();
      applyTheme();
      exRender();
    };
    resetBox.appendChild(resetAll);
    wrap.appendChild(resetBox);
    return wrap;
  }
  function renderHistory() {
    const wrap = el('div');
    const isEggView = settings.histView === 'eggs';
    const shown = history.filter((e) => (e.kind === 'egg') === isEggView);
    const sw = el('div', 'cwt-btns');
    sw.style.padding = '5px 10px';
    [
      ['items', t('items')],
      ['eggs', t('eggs')],
    ].forEach(([id, label]) => {
      const n = history.filter((e) => (e.kind === 'egg') === (id === 'eggs')).length;
      const b = el('button', 'cwt-btn' + (settings.histView === id ? ' active' : ''), label + ' (' + n + ')');
      b.style.flex = '1';
      b.onclick = () => {
        settings.histView = id;
        saveSettings();
        renderAll();
      };
      sw.appendChild(b);
    });
    wrap.appendChild(sw);
    const list = el('div', 'cwt-hist');
    if (!shown.length) {
      const e = el('div', 'cwt-row', t('noRecords'));
      e.style.color = '#555';
      list.appendChild(e);
    } else {
      shown
        .slice()
        .reverse()
        .forEach((h) => {
          const row = el('div', 'cwt-row');
          row.appendChild(el('span', 'cwt-row-name', entryLabel(h)));
          if (h.kind === 'item' && h.label && !isHidden(h)) {
            const qb = el('button', 'cwt-btn', '?');
            qb.style.cssText = 'padding:0 6px;margin-right:6px;min-width:0;';
            qb.title = t('modInfo');
            qb.onclick = () => infoOpen(h.label, null);
            row.appendChild(qb);
          }
          const tr = el('span', 'cwt-row-tier');
          if (isHidden(h)) {
            tr.textContent = '…';
            tr.style.color = '#777';
          } else if (h.tier) {
            tr.textContent = 'T' + h.tier + ' ' + TIERS[h.tier].name;
            tr.style.color = TIERS[h.tier].color;
          } else {
            tr.textContent = '?';
            tr.style.color = '#777';
          }
          row.appendChild(tr);
          list.appendChild(row);
        });
    }
    wrap.appendChild(list);
    const foot = el('div', 'cwt-footer');
    const clear = el('button', 'cwt-btn', t('clear'));
    clear.onclick = () => {
      history = history.filter((e) => (e.kind === 'egg') !== isEggView);
      saveHistory();
      renderAll();
    };
    foot.appendChild(clear);
    foot.appendChild(el('span', 'cwt-hint', shown.length + ' ' + t('records')));
    wrap.appendChild(foot);
    return wrap;
  }
  function renderAll() {
    if (!win) return;
    body.innerHTML = '';
    body.appendChild(el('div', 'cwt-section', t('lastPrize')));
    const lastBox = el('div', 'cwt-last');
    fillLast(lastBox, currentEntry || (history.length ? history[history.length - 1] : null));
    body.appendChild(lastBox);
    if (LG.chwHist) body.appendChild(sectionHeader(t('history'), 'histOpen', String(history.length)));
    if (LG.chwHist && settings.histOpen) body.appendChild(renderHistory());
    if (exIsOpen('adv:chw')) exRenderKey('adv:chw');
  }
  let corner = null,
    cornerActive = false;
  function ensureCorner() {
    if (corner || !document.body) return;
    corner = el('div');
    corner.id = 'cwt-corner';
    document.body.appendChild(corner);
  }
  function renderCorner() {
    ensureCorner();
    if (!corner) return;
    corner.innerHTML = '';
    if (!currentEntry) return;
    if (isHidden(currentEntry)) {
      corner.style.borderLeftColor = '#fff';
      corner.appendChild(el('div', 'cwt-c-q', '?'));
      return;
    }
    const tier = currentEntry.tier;
    corner.appendChild(el('div', 'cwt-c-name', entryLabel(currentEntry)));
    const tierEl = el('div', 'cwt-c-tier');
    const rateEl = el('div', 'cwt-c-rate');
    if (tier) {
      const tr = TIERS[tier];
      tierEl.textContent = 'Tier ' + tier + ' · ' + tr.name;
      tierEl.style.color = tr.color;
      corner.style.borderLeftColor = tr.color;
      rateEl.textContent = t('chance') + ': ' + tr.rate;
    } else {
      tierEl.textContent = t('unknownTier');
      tierEl.style.color = '#888';
      corner.style.borderLeftColor = '#555';
      rateEl.textContent = t('chance') + ': ?';
    }
    corner.appendChild(tierEl);
    corner.appendChild(rateEl);
  }
  function cornerShouldShow() {
    if (!cornerActive || !settings.corner || !currentEntry) return false;
    if (isHidden(currentEntry)) return true;
    return currentEntry.tier ? !!settings.tiers[currentEntry.tier] : true;
  }
  setInterval(() => {
    if (!corner) return;
    if (!cornerShouldShow()) {
      corner.style.display = 'none';
      return;
    }
    const popup = getPopup();
    if (popup) {
      const r = popup.getBoundingClientRect();
      if (r.width === 0 || r.height === 0 || getComputedStyle(popup).display === 'none') {
        corner.style.display = 'none';
        return;
      }
      corner.style.left = r.left + 12 + 'px';
      corner.style.bottom = window.innerHeight - r.bottom + 12 + 'px';
    } else {
      corner.style.left = '16px';
      corner.style.bottom = '16px';
    }
    corner.style.display = 'block';
  }, 100);
  function visibleEl(e) {
    if (!e) return false;
    const r = e.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return false;
    const cs = getComputedStyle(e);
    return cs.display !== 'none' && cs.visibility !== 'hidden';
  }
  function isPrizeRevealed(entry) {
    const popup = getPopup();
    if (!popup || !visibleEl(popup)) return false;
    const wrap = popup.querySelector('#chickn-winner-wrapper') || popup;
    if (entry.kind === 'item') {
      const key = norm(entry.label);
      const names = wrap.querySelectorAll('h4');
      for (const h of names) {
        if (visibleEl(h) && key && norm(h.textContent).includes(key)) return true;
      }
      const icon = wrap.querySelector('.grid-item canvas.equip_icon');
      return !!(icon && visibleEl(icon));
    }
    const digits = String(entry.eggs);
    const heads = wrap.querySelectorAll('h2, h3, h4, h5');
    for (const h of heads) {
      if (visibleEl(h) && h.textContent.replace(/\D/g, '') === digits) return true;
    }
    return ['eggOne', 'eggTwo', 'eggThree'].some((id) => {
      const x = document.getElementById(id);
      return !!(x && x.classList.contains('visibility-hidden'));
    });
  }
  let pendingEntries = [];
  function commitEntry(entry) {
    if (LG.chwHist && (entry.kind !== 'egg' || settings.saveEggs)) {
      history.push(entry);
      saveHistory();
    }
  }
  function revealAll() {
    let changed = false;
    pendingEntries.forEach((e) => {
      e.pending = false;
      commitEntry(e);
      changed = true;
    });
    pendingEntries = [];
    if (currentEntry && currentEntry.pending) {
      currentEntry.pending = false;
      changed = true;
    }
    if (changed) {
      renderAll();
      renderCorner();
      log('Tier revelado');
    }
  }
  setInterval(() => {
    if (!currentEntry || !currentEntry.pending) return;
    if (isPrizeRevealed(currentEntry)) revealAll();
  }, 150);
  document.addEventListener(
    'click',
    (e) => {
      let x = null;
      try {
        x =
          e.target &&
          e.target.closest &&
          e.target.closest((settings.popupSelector || DEFAULT_POPUP_SELECTOR) + ' .popup_close');
      } catch (err) {}
      if (x) revealAll();
    },
    true,
  );
  let lastSig = '';
  function addWin(entry) {
    entry.ts = Date.now();
    entry.pending = settings.hideTier;
    if (entry.pending) pendingEntries.push(entry);
    else commitEntry(entry);
    currentEntry = entry;
    cornerActive = true;
    renderAll();
    renderCorner();
    if (settings.autoShow) setVisible(true);
    log('Premio:', entry);
  }
  setInterval(() => {
    const app = W.vueApp;
    if (!app || !app.chw || !app.chw.reward) return;
    const r = app.chw.reward;
    const ids = Array.isArray(r.itemIds) ? r.itemIds.slice() : [];
    const eggs = typeof r.eggs === 'number' ? r.eggs : 0;
    if (!ids.length && !eggs) {
      lastSig = '';
      cornerActive = false;
      revealAll();
      return;
    }
    const sig = eggs + '|' + ids.join(',');
    if (sig === lastSig) return;
    lastSig = sig;
    if (eggs) {
      addWin({
        kind: 'egg',
        eggs: eggs,
        label: eggs.toLocaleString() + ' eggs',
        tier: EGGS_TO_TIER[eggs] || null,
      });
    }
    ids.forEach((id) => {
      const name = nameForItem(id);
      addWin({ kind: 'item', label: name, tier: lookupTier(name) });
    });
  }, 200);
  const MENU_VERSION = '3.25.0';
  const SMM_LOGO =
    'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+CjwhLS0gU1ZHIGNyZWF0ZWQgd2l0aCBBcnJvdywgYnkgUXVpdmVyQUkgKGh0dHBzOi8vcXVpdmVyLmFpKSAtLT4KICA8cGF0aCBkPSJtMzc5LjMgMjc5LjFjMCA4NS4xMi01OS4zOSAxMzUtMTIzLjMgMTM1LTYzLjg3IDAtMTIzLjMtNTEuNzgtMTIzLjMtMTM1IDAtOTYuNjQgNjMuMjMtMTkwLjcgMTIzLjMtMTkwLjcgNjAuMDMgMCAxMjMuMyA5NC4wOCAxMjMuMyAxOTAuN3oiIGZpbGw9IiMzODNGNTIiIC8+CiAgPHBhdGggZD0ibTIxMiAxNjYuMyAzLjkwNCAyNC41OGM1LjA1NiAzLjMyOCA3Ljg3MiA3LjI5NiA5LjI4IDEzLjA2IDAuNDQ4IDEuNiAyLjE3NiAyLjA0OCAzLjMyOCAxLjIxNiA4Ljg5Ni02LjE0NCAxOC44Mi04LjgzMiAzMC4yNy04LjgzMiAyOS43NiAwIDU1LjM2IDIzLjY4IDU3Ljc5IDUyLjEgMC4xOTIgMS41MzYgMS43MjggMi4zNjggMy4wNzIgMS45MiAzLjEzNi0xLjA4OCA1Ljg4OC0xLjY2NCA4LjE5Mi0xLjY2NCAyLjY4OCAwIDYuMTQ0IDEuNTM2IDkuMTUyIDEuNTM2IDMuMzI4IDAgMTUuODEtMTAuMyAxOS43MS0xMy45NSAwLjUxMi0wLjM4NCAwLjU3Ni0xLjA4OCAwLjQ0OC0xLjcyOC0xLjg1Ni04Ljc2OC01LjYzMi0xOS42NS04LjcwNC0yNS45Mi0wLjM4NC0wLjY0LTEuMDg4LTAuODk2LTEuNzkyLTAuNzY4bC0yMi42NiA0LjYwOGMtMC43NjggMC4xMjgtMS4wODgtMC4zMi0xLjQ3Mi0wLjgzMi0zLjU4NC01LjEyLTguMTI4LTEwLjM3LTExLjQ2LTE0LjIxLTAuNDQ4LTAuNTEyLTAuNTEyLTEuMDI0LTAuMzg0LTEuNjY0bDUuNjk2LTIzLjIzYzAuMTkyLTAuOTYtMC4xOTItMS43OTItMC45Ni0yLjI0LTguMzItNS4xMi0xNy45OC0xMC43NS0yNS42Ni0xNC4wOC0wLjcwNC0wLjMyLTEuNDcyIDAtMS45MiAwLjU3NmwtMTQuOTggMjEuNWMtMC4zMiAwLjUxMi0wLjgzMiAwLjc2OC0xLjQwOCAwLjcwNC02LjA4LTAuNTc2LTEyLjE2LTAuNzA0LTE3LjA5LTAuNTEyLTAuNjQgMC0xLjE1Mi0wLjMyLTEuNDA4LTAuODMybC0xMi42Ny0yMi41OWMtMC4zODQtMC43NjgtMS4yMTYtMS4wODgtMS45ODQtMC44MzItOS4wMjQgMi42ODgtMTguNTYgNi44NDgtMjUuMzQgMTAuODgtMC43MDQgMC4yNTYtMC45NiAwLjcwNC0wLjk2IDEuMjE2eiIgZmlsbD0iI2ZmZiIgLz4KICA8cGF0aCBkPSJtMjI5LjEgMjE0LjMgMS4wMjQgNC4xNiAxMy43NiA3LjM2YzQuNTQ0LTIuNDk2IDkuNDcyLTMuNTg0IDE0LjY2LTMuNTg0IDE1LjQ5IDAgMjguOTkgMTIuMjkgMzIuNTggMjguNDhsMTMuNjMgNi40YzIuMTEyLTAuNTEyIDUuMTg0LTMuMjY0IDUuODI0LTUuMzEyIDAtMjUuNzMtMjYuNDMtNDkuMjItNTIuOTMtNDkuMjItMTAuODggMC0yMi4zNCAzLjY0OC0yOC4xIDkuODU2LTAuMzIgMC41NzYtMC41NzYgMS4yOC0wLjQ0OCAxLjg1NnoiIGZpbGw9IiNGQ0ZDMTEiIC8+CiAgPHBhdGggZD0ibTE1NC40IDIyNS4zYzAuNTc2IDYuNTkyIDIuODggMTUuMzYgNC45OTIgMTkuODQgNS44ODggNS4xODQgMjIuNTMgMTMuMDYgMjcuNDYgMTMuMDYgNC4xNiAwIDE4LjU2LTYuNTkyIDIzLjgxLTcuNTUybDIxLjE4IDEwLjExYy0wLjQ0OC0yLjExMi0wLjUxMi0zLjk2OC0wLjUxMi01LjY5NiAwLTguNTc2IDYuMTQ0LTEzLjU3IDEyLjE2LTE2LjI2bDMuMDA4LTQuOC0yMi45MS0xMi41NC03LjA0LTIwLjFjLTEuOTItNC45OTItMjYuMDUtMTQuOTgtMzAuMjEtMTQuOTgtNC4wOTYgMC41MTItMTUuNjggNi43Mi0xOC45NCA5Ljg1Ni0xLjE1MiAxLjI4LTEuMzQ0IDIuODgtMC4xMjggMy4zMjggOC44MzIgNC40MTYgMjEuMzggMTEuODQgMjEuMzggMTkuMzMgMCA1LjgyNC00LjY3MiA5LjcyOC0xMC4xOCA5LjcyOC02Ljk3NiAwLTE1LjgxLTQuMDk2LTIwLjY3LTYuNTI4LTEuNzI4LTAuNzY4LTMuNTg0IDEuMjgtMy4zOTIgMy4yeiIgZmlsbD0iI2ZmZiIgLz4KICA8cGF0aCBkPSJtMjUwLjcgMjM2LjctMi43NTIgNS4xMmMtNS45NTIgMy44NC0xMS41MiA1Ljg4OC0xMS41MiAxMy4zMSAwIDMuMzI4IDAuNzA0IDYuOTEyIDEuNjY0IDkuMzQ0bDI1LjYgMTMuMTJjNi45NzYtNC4wMzIgMTQuMjEtNi41OTIgMTQuMjEtMTQuMjcgMC00LjIyNC0yLjA0OC05LjIxNi0wLjI1Ni0xMy4zMWwtMjUuMDItMTMuNzZjLTAuNzA0LTAuMzItMS40NzItMC4wNjQtMS45MiAwLjQ0OHoiIGZpbGw9IiNmZmYiIC8+CiAgPGNpcmNsZSBjeD0iMjU4IiBjeT0iMjU2LjkiIHI9IjExLjcxIiBmaWxsPSIjNUU2QThDIiAvPgogIDxwYXRoIGQ9Im0yODIgMjU0LjNjLTAuMjU2IDIuOTQ0IDEuMTUyIDYuMDE2IDEuMTUyIDkuMjE2IDAgOS4yMTYtNy40MjQgMTMuODktMTMuMzggMTYuNTFsMTkuNTIgMTAuM2MwLjg5NiAwLjUxMiAxLjQ3MiAxLjIxNiAxLjc5MiAyLjExMmw3LjYxNiAyMS4wNmM0LjkyOCA2LjE0NCAyMS4xOCAxNC42NiAyOC41NCAxNC42NiA0LjIyNC0wLjEyOCAxNS43NC02LjkxMiAxOS4yLTkuNzI4IDEuMDI0LTAuODMyIDAuNzY4LTIuMTc2LTAuMjU2LTIuODE2LTEwLjUtNy40ODgtMjAuNTQtMTEuOTctMjAuNTQtMjAuMDMgMC03LjI5NiA1LjQ0LTExLjg0IDExLjk3LTExLjg0IDcuMDQgMCAxNS40OSA2Ljk3NiAyMC4yMiA5Ljk4NCAxLjg1NiAxLjAyNCAzLjI2NC0wLjcwNCAzLjI2NC00LjQxNiAwLTcuMjk2LTIuODE2LTE3Ljg2LTQuOTkyLTIyLjQtMi4zNjgtMy45NjgtMjAuOTMtMTIuMjktMjUuNi0xMi4yOS02LjY1NiAwLjUxMi0yMC42NyA3Ljc0NC0yNi4zNyA3Ljc0NC00LjgtMC42NC0xNS4zNi03LjkzNi0yMC43NC05LjUzNi0wLjY0LTAuMDY0LTEuMzQ0IDAuNzA0LTEuNDA4IDEuNDcyeiIgZmlsbD0iI2ZmZiIgLz4KICA8cGF0aCBkPSJtMjA1LjMgMjYxLjZjMC40NDggMjguNTQgMjcuMTQgNDkuOTggNTEuOTcgNDkuOTggMTIuMDMgMCAyMy44Ny00LjQ4IDMwLjUzLTEwLjI0IDAuMTI4LTIuMDQ4LTEuMjE2LTUuNTY4LTIuMzA0LTcuMDRsLTExLjU4LTYuMTQ0Yy01LjA1NiAyLjMwNC0xMC43NSAzLjU4NC0xNi42NCAzLjU4NC0xNi40NSAwLTMxLjEtMTIuMzUtMzIuMzgtMjcuOWwtMTQuNC03LjA0Yy0yLjYyNCAwLjQ0OC01LjE4NCAyLjMwNC01LjE4NCA0Ljh6IiBmaWxsPSIjNDJFNENEIiAvPgogIDxwYXRoIGQ9Im0xNTkuMyAyNzUuOGMxLjE1MiA5LjUzNiA1LjEyIDIyLjI3IDcuOTM2IDI4LjQ4IDAuMzg0IDAuNzY4IDEuMTUyIDEuMDI0IDEuOTIgMC44OTZsMjQuMTMtMy41ODRjMC41NzYtMC4wNjQgMC45NiAwLjE5MiAxLjI4IDAuNjQgMy4yNjQgNC44NjQgNy44MDggOS44NTYgMTEuNDYgMTMuNWwtNi40NjQgMjUuNDFjLTAuMjU2IDAuOTYgMC4zMiAxLjc5MiAxLjE1MiAyLjI0IDguNDQ4IDQuNDE2IDE5LjE0IDkuMDg4IDI2LjY5IDExLjQ2IDAuODk2IDAuMjU2IDEuODU2LTAuMDY0IDIuMzY4LTAuNzY4IDQuMTYtNi42NTYgOS43MjgtMTQuMzQgMTQuMjctMTkuMzNsMTkuMDEgMC4yNTZjMC41MTIgMCAwLjgzMiAwLjMyIDEuMDI0IDAuNzA0IDMuNzEyIDYuOTEyIDcuNzQ0IDE1LjIzIDEwLjI0IDIwLjk5IDAuNTEyIDAuODMyIDEuNDA4IDEuMjggMi4zNjggMS4wODggOC44OTYtMi4xMTIgMTkuODQtNi4yMDggMjYuMzctOS4yOCAwLjc2OC0wLjQ0OCAxLjE1Mi0xLjM0NCAxLjAyNC0yLjI0LTAuNzA0LTcuNDg4LTAuODk2LTE2LjM4LTIuMTEyLTIxLjgyLTUuNTY4LTQuMTYtOS40MDgtOS41MzYtMTEuMjYtMTQuNTktMC42NC0xLjA4OC0xLjg1Ni0xLjQwOC0yLjk0NC0wLjgzMi05LjI4IDUuNDQtMjAuMjkgOC4wNjQtMzEuMyA4LjA2NC0yOS45NS0wLjMyLTU2LjUxLTI0LjE5LTU3LjkyLTUyLjI5LTAuMTkyLTEuNDcyLTEuNi0yLjI0LTIuODE2LTEuODU2LTMuMDcyIDEuMDI0LTYuMDggMS41MzYtOC41MTIgMS41MzYtMi42ODggMC01LjYzMi0xLjE1Mi03Ljc0NC0xLjIxNmwtMTkuMzkgMTEuNDZjLTAuNTc2IDAuMTI4LTAuODMyIDAuNTc2LTAuNzY4IDEuMDg4eiIgZmlsbD0iI2ZmZiIgLz4KPC9zdmc+';
  function smmLogoImg(h, extra) {
    const i = document.createElement('img');
    i.src = SMM_LOGO;
    i.alt = 'Neonix';
    i.draggable = false;
    const hs = typeof h === 'number' ? h + 'px' : h;
    i.style.cssText =
      'height:' +
      hs +
      ';width:' +
      hs +
      ';object-fit:contain;vertical-align:middle;flex-shrink:0;pointer-events:none;' +
      (extra || '');
    return i;
  }
  function smmGlow(g, plain) {
    const k = Math.max(0, g) / 100;
    if (!k) return plain || 'none';
    const a = Math.min(1, k);
    return (
      'drop-shadow(0 0 ' +
      8 * k +
      'px rgba(74,158,255,' +
      a +
      ')) drop-shadow(0 0 ' +
      18 * k +
      'px rgba(74,158,255,' +
      0.9 * a +
      ')) drop-shadow(0 0 ' +
      30 * k +
      'px rgba(74,158,255,' +
      0.6 * a +
      '))'
    );
  }
  function smmStyleMenu(i) {
    const o = settings.logo;
    i.style.display = o.menuOn ? '' : 'none';
    i.style.height = o.menuSize + 'px';
    i.style.width = o.menuSize + 'px';
    i.style.transform = 'translate(' + o.menuX + 'px,' + o.menuY + 'px)';
    i.style.filter = smmGlow(o.menuGlow, 'drop-shadow(0 2px 3px rgba(0,0,0,.8))');
    i.style.marginTop = -o.menuSize * 0.17 + 'px';
    i.style.marginBottom = -o.menuSize * 0.19 + 'px';
  }
  function smmStyleInfo(i) {
    const o = settings.logo;
    i.style.display = o.infoOn ? '' : 'none';
    if (i.classList.contains('smm-info-wm')) {
      const hw = Math.max(16, Math.round(o.infoSize * 0.075));
      i.style.height = hw + 'px';
      i.style.width = Math.round(hw * SMM_WORDMARK_R) + 'px';
      i.style.transform = 'translate(' + o.infoX + 'px,' + o.infoY + 'px)';
      i.style.filter = smmGlow(o.infoGlow, 'drop-shadow(0 2px 3px rgba(0,0,0,.6))');
      return;
    }
    const sz = o.infoSize / 100 + 'em';
    i.style.height = sz;
    i.style.width = sz;
    i.style.transform = 'translate(' + o.infoX + 'px,' + o.infoY + 'px)';
    i.style.filter = smmGlow(o.infoGlow, 'drop-shadow(0 2px 3px rgba(0,0,0,.6))');
  }
  function smmLogoApply() {
    document.querySelectorAll('img.smm-menu-logo').forEach(smmStyleMenu);
    document.querySelectorAll('img.smm-info-logo').forEach(smmStyleInfo);
    try {
      smmSideLogo();
    } catch (e) {}
  }
  let menuEl = null,
    menuBody = null,
    menuTitleEl = null,
    menuHintEl = null,
    menuLangBox = null;
  const menuStyle = document.createElement('style');
  menuStyle.textContent = ` #smm * { box-sizing:border-box; } #smm { position:fixed; top:120px; left:20px; z-index:2147483647; width:380px; font-family:'Segoe UI',Arial,sans-serif; background:#1b1b1b; color:#ddd; border:1px solid #111; box-shadow:4px 4px 0 #000, 0 0 0 1px #333; user-select:none; display:block; overflow:hidden; } #smm .smm-title { background:#2a2a2a; padding:6px 10px; display:flex; align-items:center; justify-content:space-between; cursor:move; border-bottom:1px solid #111; font-size:12px; font-weight:700; letter-spacing:.5px; } #smm .smm-ver { color:#555; font-size:9px; font-weight:600; margin-left:6px; } #smm .smm-x { background:transparent; border:none; color:#888; font-size:12px; cursor:pointer; padding:0 2px; } #smm .smm-x:hover { color:#ff5f57; } #smm .smm-cat { display:flex; align-items:center; justify-content:space-between; cursor:pointer; padding:5px 10px; background:#252525; border-top:1px solid #111; border-bottom:1px solid #111; font-size:10px; font-weight:700; color:#4a9eff; letter-spacing:.8px; text-transform:uppercase; } #smm .smm-cat:hover { background:#2d2d2d; } #smm .smm-count { color:#555; font-weight:600; } #smm .smm-row { display:flex; align-items:center; justify-content:space-between; cursor:pointer; padding:6px 12px; border-bottom:1px solid #1e1e1e; font-size:12px; color:#ccc; } #smm .smm-row:hover { background:#222; color:#fff; } #smm .smm-check { width:14px; height:14px; border:1px solid #555; background:#1b1b1b; border-radius:2px; display:flex; align-items:center; justify-content:center; flex-shrink:0; } #smm .smm-check.on { background:#4a9eff; border-color:#4a9eff; } #smm .smm-check.on::after { content:'✓'; color:#fff; font-size:10px; font-weight:900; line-height:1; } #smm .smm-foot { display:flex; align-items:center; justify-content:space-between; padding:5px 8px; background:#222; border-top:1px solid #111; } #smm .smm-hint { font-size:9px; color:#555; letter-spacing:.5px; text-transform:uppercase; } #smm .smm-langs { display:flex; gap:4px; } #smm .smm-lang { background:#2a2a2a; color:#bbb; border:1px solid #444; padding:2px 7px; border-radius:2px; font-size:9px; font-weight:700; cursor:pointer; letter-spacing:.5px; } #smm .smm-lang:hover { background:#4a9eff; color:#fff; border-color:#4a9eff; } #smm .smm-lang.active { background:#4a9eff; color:#fff; border-color:#4a9eff; } `;
  (document.head || document.documentElement).appendChild(menuStyle);
  registerModule({
    id: 'chw',
    category: { id: 'chw', order: 0, label: () => t('catChw') },
    name: () => t('modChw'),
    isOpen: () => WINS.chw.isOpen(),
    toggle: () => WINS.chw.toggle(),
  });
  function applyMenuPos() {
    if (!menuEl) return;
    const m = settings.menu;
    const x = Math.max(0, Math.min(window.innerWidth - 60, m.x));
    const y = Math.max(0, Math.min(window.innerHeight - 30, m.y));
    menuEl.style.left = x + 'px';
    menuEl.style.top = y + 'px';
  }
  function setMenuDisplay() {
    if (menuEl) menuEl.style.display = settings.menu.open ? 'block' : 'none';
  }
  function setMenuOpen(v) {
    settings.menu.open = v;
    saveSettings();
    setMenuDisplay();
    if (!v && SX.closeMenu) exCloseAll();
  }
  function renderMenu() {
    if (!menuBody) return;
    const st = menuBody.scrollTop;
    menuTitleEl.textContent = t('menuTitle');
    menuHintEl.textContent = t('hotkey');
    menuLangBox.innerHTML = '';
    ['en', 'es'].forEach((code) => {
      const b = el('button', 'smm-lang' + (settings.lang === code ? ' active' : ''), code.toUpperCase());
      b.onclick = () => {
        settings.lang = code;
        saveSettings();
        renderAll();
        renderCorner();
        renderMenu();
        renderModules();
        exRender();
      };
      menuLangBox.appendChild(b);
    });
    if (menuTabsEl) {
      menuTabsEl.innerHTML = '';
      [
        ['mods', t('tabMods')],
        ['set', t('tabSet')],
      ].forEach(([id, label]) => {
        const b = el('div', 'smm-tab' + (MENU_TAB === id ? ' active' : ''), label);
        b.onclick = () => {
          MENU_TAB = id;
          renderMenu();
        };
        menuTabsEl.appendChild(b);
      });
    }
    menuBody.innerHTML = '';
    if (MENU_TAB === 'set') {
      renderMenuSettings();
      menuBody.scrollTop = st;
      return;
    }
    MENU_LAYOUT.forEach((c) => {
      const mods = c.mods.map((id) => MODULES.find((m) => m.id === id)).filter(Boolean);
      const collapsed = !!settings.menu.collapsed[c.id];
      const head = el('div', 'smm-cat');
      head.appendChild(el('span', '', (collapsed ? '▸ ' : '▾ ') + c.label()));
      head.appendChild(el('span', 'smm-count', String(mods.length)));
      head.onclick = () => {
        settings.menu.collapsed[c.id] = !collapsed;
        saveSettings();
        renderMenu();
      };
      menuBody.appendChild(head);
      if (collapsed) return;
      mods.forEach((m) => {
        const standalone = inWin(m.id) || !!EXTRA_MODS[m.id] || m.id === 'theme'; // se abre en su propia ventana
        const expanded = !standalone && settings.menu.mods.acc === m.id;
        const on = standalone ? m.isOpen() : expanded;
        const row = el('div', 'smm-row' + (on ? ' sel' : ''));
        row.appendChild(el('span', '', m.name()));
        row.appendChild(el('span', 'smm-chev', standalone ? (on ? '●' : '↗') : expanded ? '▾' : '▸'));
        row.onclick = () => m.toggle();
        menuBody.appendChild(row);
        if (expanded && WINS[m.id]) {
          const box = el('div', 'smm-box');
          menuBody.appendChild(box);
          WINS[m.id].mount(box);
        }
      });
    });
    menuBody.scrollTop = st;
  }
  function buildMenu() {
    if (menuEl || !document.body) return;
    menuEl = el('div', 'smm-win');
    menuEl.id = 'smm';
    const title = el('div', 'smm-title');
    title.style.padding = '5px 10px';
    const left = el('span');
    left.style.cssText = 'display:inline-flex;align-items:center;gap:10px;';
    {
      const ml = smmLogoImg(72);
      ml.className = 'smm-menu-logo';
      smmStyleMenu(ml);
      left.appendChild(ml);
    }
    menuTitleEl = el('span');
    menuTitleEl.style.cssText =
      'font-size:18px;font-weight:800;color:#fff;letter-spacing:.8px;text-shadow:0 0 6px rgba(74,158,255,1),0 0 14px rgba(74,158,255,.9),0 0 26px rgba(74,158,255,.6),0 2px 3px #000;';
    left.appendChild(menuTitleEl);
    left.appendChild(el('span', 'smm-ver', 'v' + MENU_VERSION));
    const x = el('button', 'smm-x', '✕');
    x.onmousedown = (e) => e.stopPropagation();
    x.onclick = () => setMenuOpen(false);
    title.appendChild(left);
    title.appendChild(x);
    menuEl.appendChild(title);
    menuTabsEl = el('div', 'smm-tabs');
    menuEl.appendChild(menuTabsEl);
    menuBody = el('div', 'smm-body');
    menuEl.appendChild(menuBody);
    const foot = el('div', 'smm-foot');
    menuHintEl = el('span', 'smm-hint');
    menuLangBox = el('div', 'smm-langs');
    foot.appendChild(menuHintEl);
    foot.appendChild(menuLangBox);
    menuEl.appendChild(foot);
    document.body.appendChild(menuEl);
    applyMenuPos();
    setMenuDisplay();
    let drag = null;
    title.addEventListener('mousedown', (e) => {
      const r = menuEl.getBoundingClientRect();
      drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
      e.preventDefault();
    });
    document.addEventListener('mousemove', (e) => {
      if (!drag) return;
      settings.menu.x = e.clientX - drag.dx;
      settings.menu.y = e.clientY - drag.dy;
      applyMenuPos();
    });
    document.addEventListener('mouseup', () => {
      if (drag) {
        drag = null;
        saveSettings();
      }
    });
    renderMenu();
  }
  document.addEventListener('keydown', (e) => {
    if (!e.key || e.key.toLowerCase() !== 'h') return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    const tg = e.target;
    if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.isContentEditable)) return;
    setMenuOpen(!settings.menu.open);
  });
  const winStyle = document.createElement('style');
  winStyle.textContent = ` .smm-win * { box-sizing:border-box; margin:0; padding:0; } .smm-win { position:fixed; top:140px; left:260px; z-index:2147483646; width:300px; font-family:'Segoe UI',Arial,sans-serif; background:#1b1b1b; color:#ddd; border:1px solid #111; box-shadow:4px 4px 0 #000, 0 0 0 1px #333; user-select:none; display:block; overflow:hidden; } .smm-win .sw-title { background:#2a2a2a; padding:6px 10px; display:flex; align-items:center; justify-content:space-between; cursor:move; border-bottom:1px solid #111; font-size:12px; font-weight:700; letter-spacing:.5px; } .smm-win .sw-x { background:transparent; border:none; color:#888; font-size:12px; cursor:pointer; padding:0 2px; } .smm-win .sw-x:hover { color:#ff5f57; } .smm-win .sw-row { display:flex; align-items:center; justify-content:space-between; gap:10px; cursor:pointer; padding:6px 12px; border-bottom:1px solid #1e1e1e; font-size:11px; color:#bbb; } .smm-win .sw-row:hover { background:#222; } .smm-win .sw-row.static { cursor:default; } .smm-win .sw-row.static:hover { background:transparent; } .smm-win .sw-check { width:14px; height:14px; border:1px solid #555; background:#1b1b1b; border-radius:2px; display:flex; align-items:center; justify-content:center; flex-shrink:0; } .smm-win .sw-check.on { background:#4a9eff; border-color:#4a9eff; } .smm-win .sw-check.on::after { content:'✓'; color:#fff; font-size:10px; font-weight:900; line-height:1; } .smm-win .sw-range { padding:6px 12px 10px; border-bottom:1px solid #1e1e1e; } .smm-win .sw-range-head { display:flex; justify-content:space-between; font-size:11px; color:#bbb; margin-bottom:5px; } .smm-win .sw-range-head b { color:#fff; } .smm-win input[type=range] { width:100%; accent-color:#4a9eff; cursor:pointer; } .smm-win .sw-foot { display:flex; align-items:center; justify-content:space-between; padding:5px 8px; background:#222; border-top:1px solid #111; } .smm-win .sw-hint { font-size:9px; color:#555; letter-spacing:.5px; text-transform:uppercase; } .smm-win .sw-btn { background:#2a2a2a; color:#bbb; border:1px solid #444; padding:3px 8px; border-radius:2px; font-size:9px; font-weight:700; cursor:pointer; letter-spacing:.5px; text-transform:uppercase; } .smm-win .sw-btn:hover { background:#4a9eff; color:#fff; border-color:#4a9eff; } `;
  (document.head || document.documentElement).appendChild(
    winStyle,
  ); /* ====== Núcleo de ventanas: menú principal + ventanas (modo desplegable o una ventana por opción) ====== */
  const ADV_MODS = { chw: 1, soft: 1, emoji: 1, names: 1, miss: 1, emote: 1, gen: 1 }; // tienen apartado «Avanzado»
  const EXTRA_MODS = {
    shot: 1,
    sound: 1,
    stamp: 1,
    iteminfo: 1,
    hatcombo: 1,
    humo: 1,
    stickers: 1,
    skincombos: 1,
  }; // siempre en su propia ventana (igual que Custom theme)
  const ADV_W = {
    shot: 380,
    emote: 480,
    gen: 430,
    sound: 420,
    iteminfo: 360,
    swap: 700,
    hatcombo: 720,
    stamp: 700,
    humo: 720,
    stickers: 780,
    recolor: 700,
    skincombos: 460,
  };
  const WINS = {};
  const EXW = {};
  let MENU_TAB = 'mods',
    menuTabsEl = null;
  const SXK = 'smmSetX_v1';
  const SX = (function () {
    const d = { mode: 'menu', closeOthers: true, closeMenu: true };
    try {
      const r = JSON.parse(localStorage.getItem(SXK));
      if (r && typeof r === 'object') {
        if (r.mode === 'menu' || r.mode === 'windows') d.mode = r.mode;
        if (typeof r.closeOthers === 'boolean') d.closeOthers = r.closeOthers;
        if (typeof r.closeMenu === 'boolean') d.closeMenu = r.closeMenu;
      }
    } catch (e) {}
    return d;
  })();
  const sxSave = () => {
    try {
      localStorage.setItem(SXK, JSON.stringify(SX));
    } catch (e) {}
  };
  const MENU_LAYOUT = [
    { id: 'ui', label: () => t('catUi'), mods: ['soft', 'theme', 'chw'] },
    { id: 'names', label: () => t('catNames'), mods: ['emoji', 'emote', 'gen', 'names'] },
    {
      id: 'inv',
      label: () => t('catInv'),
      mods: ['count', 'miss', 'skincombos', 'stamp', 'iteminfo', 'hatcombo', 'stickers', 'swap', 'recolor'],
    },
    { id: 'other', label: () => t('catOther'), mods: ['sound', 'humo', 'history', 'shot'] },
  ];
  const coreStyle = document.createElement('style');
  coreStyle.textContent = ` #smm .smm-body { max-height:calc(100vh - 200px); overflow-y:auto; } #smm .smm-row.sel { background:#222; color:#fff; } #smm .smm-chev { color:#888; font-size:11px; } #smm .smm-box { border-left:3px solid #4a9eff; background:#181818; } #smm .smm-tabs { display:flex; background:#222; border-bottom:1px solid #111; } #smm .smm-tab { flex:1; padding:6px 0; text-align:center; font-size:10px; font-weight:700; letter-spacing:.8px; text-transform:uppercase; color:#666; cursor:pointer; border-bottom:2px solid transparent; } #smm .smm-tab:hover { color:#aaa; } #smm .smm-tab.active { color:#fff; border-bottom-color:#4a9eff; } .smm-pop .sw-scroll { max-height:none; overflow:visible; } `;
  (document.head || document.documentElement).appendChild(coreStyle);
  const exIsOpen = (key) => !!(EXW[key] && EXW[key].open);
  const exPosKey = (key) => (SX.closeOthers ? 'extra' : key);
  function exEnsure(key) {
    const rec = EXW[key] || (EXW[key] = { open: false });
    if (rec.el) return rec;
    if (!document.body) return null;
    const w = el('div', 'smm-win smm-pop');
    w.dataset.key = key;
    const title = el('div', 'sw-title');
    rec.title = el('span');
    const x = el('button', 'sw-x', '✕');
    x.onmousedown = (e) => e.stopPropagation();
    x.onclick = () => exClose(key);
    title.appendChild(rec.title);
    title.appendChild(x);
    rec.body = el('div');
    rec.body.style.cssText = 'max-height:calc(100vh - 90px);overflow-y:auto';
    w.appendChild(title);
    w.appendChild(rec.body);
    document.body.appendChild(w);
    rec.el = w;
    let drag = null;
    title.addEventListener('mousedown', (e) => {
      const r = w.getBoundingClientRect();
      drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
      e.preventDefault();
    });
    document.addEventListener('mousemove', (e) => {
      if (!drag) return;
      settings.menu.pos[exPosKey(key)] = { x: e.clientX - drag.dx, y: e.clientY - drag.dy };
      exPlace(key);
    });
    document.addEventListener('mouseup', () => {
      if (drag) {
        drag = null;
        saveSettings();
      }
    });
    return rec;
  }
  function exPlace(key) {
    const rec = EXW[key];
    if (!rec || !rec.el) return;
    const p = settings.menu.pos[exPosKey(key)],
      w = rec.el;
    if (p && typeof p.x === 'number' && typeof p.y === 'number') {
      w.style.left = Math.max(0, Math.min(window.innerWidth - 60, p.x)) + 'px';
      w.style.top = Math.max(0, Math.min(window.innerHeight - 30, p.y)) + 'px';
    } else {
      const m = menuEl ? menuEl.getBoundingClientRect() : null;
      const n = SX.closeOthers
        ? 0
        : Math.max(0, Object.keys(EXW).filter((k) => k !== key && EXW[k].open).length);
      w.style.left =
        Math.max(0, Math.min(window.innerWidth - w.offsetWidth - 8, (m ? m.right + 10 : 260) + n * 26)) +
        'px';
      w.style.top = Math.max(0, (m ? m.top : 140) + n * 26) + 'px';
    }
  }
  function exCloseAll(except) {
    Object.keys(EXW).forEach((k) => {
      if (k !== except && EXW[k].open) {
        EXW[k].open = false;
        if (EXW[k].el) EXW[k].el.style.display = 'none';
      }
    });
    try {
      if (themeWin.isOpen()) themeWin.set(false);
    } catch (e) {}
  }
  const exCloseGeneric = () => exCloseAll();
  function exOpen(key, titleFn, builder, width) {
    if (SX.closeOthers) exCloseAll(key);
    const rec = exEnsure(key);
    if (!rec) return;
    rec.open = true;
    rec.titleFn = titleFn;
    rec.builder = builder;
    rec.el.style.width = (width || 360) + 'px';
    rec.el.style.display = 'block';
    exPlace(key);
    exRenderKey(key);
    renderMenu();
  }
  function exRenderKey(key) {
    const rec = EXW[key];
    if (!rec || !rec.open || !rec.body) return;
    rec.title.textContent = rec.titleFn();
    const st = rec.body.scrollTop;
    rec.body.innerHTML = '';
    rec.builder(rec.body);
    rec.body.scrollTop = st;
  }
  function exRender() {
    Object.keys(EXW).forEach((k) => exRenderKey(k));
  }
  function exClose(key) {
    const rec = EXW[key];
    if (rec) {
      rec.open = false;
      if (rec.el) rec.el.style.display = 'none';
    }
    renderMenu();
  }
  function inWin(id) {
    return SX.mode === 'windows' || id === 'recolor' || id === 'hatcombo';
  }
  function createModuleWindow(id, titleKey, buildBody) {
    const isExtra = !!EXTRA_MODS[id],
      hasAdv = !!ADV_MODS[id],
      advKey = 'adv:' + id,
      modKey = 'mod:' + id;
    const api = {
      box: null,
      advInline: false,
      isOpen: () =>
        isExtra
          ? exIsOpen(id)
          : inWin(id)
            ? exIsOpen(modKey)
            : settings.menu.mods.acc === id || exIsOpen(advKey),
      mount(box) {
        api.box = box;
        api.renderInline();
      },
      renderInline() {
        const b = api.box;
        if (!b || !b.isConnected) return;
        b.innerHTML = '';
        buildBody(b, false);
        if (hasAdv) {
          const r = el('div', 'sw-row');
          r.appendChild(el('span', '', (exIsOpen(advKey) ? '▾ ' : '▸ ') + t('advBtn') + ' ↗'));
          r.onclick = () => api.openAdv();
          b.appendChild(r);
        }
      },
      fillWindow(bd) {
        buildBody(bd, false);
        if (hasAdv) {
          const r = el('div', 'sw-row');
          r.appendChild(el('span', '', (api.advInline ? '▾ ' : '▸ ') + t('advBtn')));
          r.onclick = () => {
            api.advInline = !api.advInline;
            exRenderKey(modKey);
          };
          bd.appendChild(r);
          if (api.advInline) {
            const sub = el('div');
            buildBody(sub, true);
            bd.appendChild(sub);
          }
        }
      },
      openAdv() {
        if (exIsOpen(advKey)) {
          exClose(advKey);
          return;
        }
        exOpen(
          advKey,
          () => t(titleKey) + ' · ' + t('advBtn'),
          (bd) => buildBody(bd, true),
          ADV_W[id],
        );
      },
      render() {
        if (isExtra) {
          exRenderKey(id);
          return;
        }
        api.renderInline();
        exRenderKey(advKey);
        exRenderKey(modKey);
      },
      sync() {},
      set(v) {
        if (isExtra) {
          if (v)
            exOpen(
              id,
              () => t(titleKey),
              (bd) => buildBody(bd, false),
              ADV_W[id],
            );
          else exClose(id);
          return;
        }
        if (inWin(id)) {
          if (v)
            exOpen(
              modKey,
              () => t(titleKey),
              (bd) => api.fillWindow(bd),
              ADV_W[id] || 390,
            );
          else exClose(modKey);
          return;
        }
        if (v) settings.menu.mods.acc = id;
        else if (settings.menu.mods.acc === id) settings.menu.mods.acc = '';
        saveSettings();
        renderMenu();
      },
      toggle() {
        api.set(!(isExtra ? exIsOpen(id) : inWin(id) ? exIsOpen(modKey) : settings.menu.mods.acc === id));
      },
    };
    WINS[id] = api;
    return api;
  }
  function renderMenuSettings() {
    const row = (label, right) => {
      const r = el('div', 'sw-row static');
      r.appendChild(el('span', '', label));
      r.appendChild(right);
      return r;
    };
    const toggle = (label, key) => {
      const r = el('div', 'sw-row');
      r.appendChild(el('span', '', label));
      r.appendChild(el('div', 'sw-check' + (SX[key] ? ' on' : '')));
      r.onclick = () => {
        SX[key] = !SX[key];
        sxSave();
        renderMenu();
      };
      return r;
    };
    menuBody.appendChild(el('div', 'sw-sec', t('setWin')));
    const mb = el('div', 'sw-btns');
    mb.style.margin = '0';
    [
      ['menu', t('setModeMenu')],
      ['windows', t('setModeWin')],
    ].forEach(([k, label]) => {
      const b = el('button', 'sw-btn' + (SX.mode === k ? ' on' : ''), label);
      b.onclick = () => {
        if (SX.mode === k) return;
        exCloseAll();
        settings.menu.mods.acc = '';
        SX.mode = k;
        sxSave();
        saveSettings();
        renderMenu();
      };
      mb.appendChild(b);
    });
    const mr = el('div', 'sw-box');
    mr.appendChild(mb);
    menuBody.appendChild(mr);
    menuBody.appendChild(toggle(t('setCloseOthers'), 'closeOthers'));
    menuBody.appendChild(toggle(t('setCloseMenu'), 'closeMenu'));
    const es = settings.lang === 'es';
    const flag = (label, obj, key, save) => {
      const r = el('div', 'sw-row');
      r.appendChild(el('span', '', label));
      r.appendChild(el('div', 'sw-check' + (obj[key] ? ' on' : '')));
      r.onclick = () => {
        obj[key] = !obj[key];
        save();
        renderMenu();
      };
      menuBody.appendChild(r);
    };
    menuBody.appendChild(el('div', 'sw-sec', es ? 'Registros y avisos' : 'Logs and notices'));
    flag(es ? 'Mostrar avisos en pantalla' : 'Show on-screen notices', LG, 'toasts', lgSave);
    flag(es ? 'Guardar historial de premios' : 'Save prize history', LG, 'chwHist', () => {
      lgSave();
      renderAll();
    });
    flag(es ? 'Guardar historial de sonidos' : 'Save sound history', LG, 'sndHist', () => {
      lgSave();
      SND.logVer++;
    });
    flag(es ? 'Pausar tareas si no veo el juego' : 'Pause tasks while tab is hidden', LG, 'saver', lgSave);
    menuBody.appendChild(el('div', 'sw-sec', t('setLang')));
    const lb = el('div', 'sw-btns');
    lb.style.margin = '0';
    [
      ['en', 'English'],
      ['es', 'Español'],
    ].forEach(([code, label]) => {
      const b = el('button', 'sw-btn' + (settings.lang === code ? ' on' : ''), label);
      b.onclick = () => {
        settings.lang = code;
        saveSettings();
        renderAll();
        renderCorner();
        renderMenu();
        renderModules();
        exRender();
      };
      lb.appendChild(b);
    });
    const lr = el('div', 'sw-box');
    lr.appendChild(lb);
    menuBody.appendChild(lr);
    bkRender();
  }
  Object.assign(I18N.es, {
    gnCheck: 'Comprobar con el campo',
    gnLearning: (a, b) => 'Comprobando… ' + a + '/' + b,
    gnUnknown: 'Sin comprobar: pulsa «Comprobar con el campo»',
    gnForget: 'Olvidar comprobaciones',
    gnKnown: 'caracteres comprobados',
    catNames: 'Nombre / emojis',
    catOther: 'Otro',
    tabMods: 'Módulos',
    tabSet: 'Ajustes',
    setWin: 'Ventanas',
    setModeMenu: 'Menú desplegable',
    setModeWin: 'Una ventana por opción',
    setCloseOthers: 'Cerrar las ventanas al abrir una nueva',
    setCloseMenu: 'Cerrar las ventanas al cerrar el menú',
    setLang: 'Idioma',
    advBtn: 'Avanzado',
    softClipAll: 'Recorte agresivo de todas las cajas redondeadas (puede cortar menús)',
    sndGrenades: 'Granadas',
    sndNoGrenade:
      'Aún no se detectó ningún sonido de granada: lanza una (o mira «Registro de sonidos») y vuelve a abrir esta ventana.',
    sndGrpGrenade: 'Sonidos de granada',
    sndOthers: 'Otros',
    sndSearch: 'Buscar un sonido del juego…',
    sndOthersHint:
      'No hay sonidos para mostrar (el mapa de sonidos aún no cargó o la búsqueda no encontró nada).',
    sndGo: 'Ir a este sonido en la lista',
    sndSpatialNote:
      'Granadas, Melee y «Otros» también se cambian cuando suenan con efecto de posición (otros jugadores).',
    gnOnly: 'Mostrar solo estilos que el campo del juego acepta',
    gnBad: 'El campo del juego borra algún carácter de este estilo',
    gnOkF: 'El campo del juego lo acepta',
    gnHiddenN: (n) => n + ' estilo(s) oculto(s) porque el campo los borra.',
    gnEncNote:
      'Según tus pruebas el juego ya no decodifica &#…; en nombres ni en el chat: déjalo apagado salvo que la prueba lo confirme.',
  });
  Object.assign(I18N.en, {
    gnCheck: 'Check with the field',
    gnLearning: (a, b) => 'Checking… ' + a + '/' + b,
    gnUnknown: 'Not checked: press “Check with the field”',
    gnForget: 'Forget checks',
    gnKnown: 'checked characters',
    catNames: 'Names / emojis',
    catOther: 'Other',
    tabMods: 'Modules',
    tabSet: 'Settings',
    setWin: 'Windows',
    setModeMenu: 'Dropdown menu',
    setModeWin: 'One window per option',
    setCloseOthers: 'Close other windows when opening a new one',
    setCloseMenu: 'Close the windows when the menu closes',
    setLang: 'Language',
    advBtn: 'Advanced',
    softClipAll: 'Aggressive clipping of all rounded boxes (may cut menus)',
    sndGrenades: 'Grenades',
    sndNoGrenade: 'No grenade sound detected yet: throw one (or check “Sound log”) and reopen this window.',
    sndGrpGrenade: 'Grenade sounds',
    sndOthers: 'Others',
    sndSearch: 'Search a game sound…',
    sndOthersHint: 'No sounds to show (the sound map hasn’t loaded yet or nothing matched).',
    sndGo: 'Jump to this sound in the list',
    sndSpatialNote:
      'Grenades, Melee and “Others” are also changed when they play with a position effect (other players).',
    gnOnly: 'Show only styles the game field accepts',
    gnBad: 'The game field deletes some character of this style',
    gnOkF: 'The game field accepts it',
    gnHiddenN: (n) => n + ' style(s) hidden because the field deletes them.',
    gnEncNote:
      'According to your tests the game no longer decodes &#…; in names or chat: leave it off unless the test confirms it.',
  });
  WINS.chw = createModuleWindow('chw', 'modChw', (b, A) => {
    if (A) {
      const sh = cwtShell();
      sh.appendChild(renderSettings());
      b.appendChild(sh);
      return;
    }
    buildWindow();
    renderAll();
    b.appendChild(win);
  });

  function diagBox(getText) {
    const box = el('div', 'sw-box');
    const row = el('div', 'sw-btns');
    row.style.marginTop = '0';
    const btn = el('button', 'sw-btn', t('diagBtn'));
    const cp = el('button', 'sw-btn', t('diagCopy'));
    const ta = el('textarea', 'sw-input');
    ta.rows = 8;
    ta.readOnly = true;
    ta.style.cssText = 'display:none;margin-top:6px;resize:vertical';
    const fill = () => {
      let txt = '';
      try {
        txt = getText();
      } catch (e) {
        txt = 'error: ' + e;
      }
      ta.value = txt;
      ta.style.display = 'block';
      return txt;
    };
    btn.onclick = () => {
      fill();
      ta.focus();
      ta.select();
    };
    cp.onclick = async () => {
      const txt = fill();
      let ok = false;
      try {
        await navigator.clipboard.writeText(txt);
        ok = true;
      } catch (e) {
        try {
          ta.focus();
          ta.select();
          ok = document.execCommand('copy');
        } catch (e2) {}
      }
      if (ok) {
        cp.textContent = t('diagCopied');
        setTimeout(() => {
          cp.textContent = t('diagCopy');
        }, 1500);
      } else {
        ta.focus();
        ta.select();
      }
    };
    row.appendChild(btn);
    row.appendChild(cp);
    box.appendChild(row);
    box.appendChild(ta);
    return box;
  }
  function softDiagText() {
    const desc = (e, pseudo) => {
      const cs = getComputedStyle(e, pseudo || null);
      const cls =
        typeof e.className === 'string' && e.className.trim()
          ? '.' + e.className.trim().replace(/\s+/g, '.')
          : '';
      return (
        e.tagName.toLowerCase() +
        (e.id ? '#' + e.id : '') +
        cls +
        ' | radius:' +
        cs.borderRadius +
        ' | overflow:' +
        cs.overflow +
        ' | border:' +
        cs.borderTopWidth +
        ' ' +
        cs.borderTopStyle +
        ' ' +
        cs.borderTopColor +
        ' | outline:' +
        cs.outlineWidth +
        ' ' +
        cs.outlineStyle +
        ' | shadow:' +
        cs.boxShadow.slice(0, 90) +
        ' | bg:' +
        cs.backgroundColor +
        (cs.backgroundImage !== 'none' ? ' ' + cs.backgroundImage.slice(0, 70) : '') +
        ' | clip:' +
        cs.clipPath
      );
    };
    const base =
      document.querySelector('#chickenNugget') ||
      Array.from(document.querySelectorAll('.popup_window')).find(visibleEl);
    if (!base) return "(abre primero la ventana que falla, por ejemplo Chick'n Winner, y vuelve a pulsar)";
    const out = ['--- ' + (base.id || base.className) + ' y sus padres ---'];
    let e = base,
      i = 0;
    while (e && e !== document.body && i++ < 6) {
      out.push(desc(e));
      e = e.parentElement;
    }
    out.push('--- hijos ---');
    Array.from(base.children).forEach((c) => out.push(desc(c)));
    const w = base.querySelector('#chickn-winner-wrapper');
    if (w)
      Array.from(w.children)
        .slice(0, 4)
        .forEach((c) => out.push('  ' + desc(c)));
    out.push('--- pseudo-elementos ---');
    [base, base.parentElement].forEach((x) => {
      if (!x) return;
      ['::before', '::after'].forEach((ps) => {
        const cs = getComputedStyle(x, ps);
        if (cs.content && cs.content !== 'none')
          out.push(
            (x.id || x.className) +
              ' ' +
              ps +
              ' content:' +
              cs.content +
              ' radius:' +
              cs.borderRadius +
              ' pos:' +
              cs.position,
          );
      });
    });
    return out.join('\n');
  }
  function softCss() {
    const o = settings.soft;
    if (!o.on) return '';
    const r = o.radius;
    const R = (k) => Math.round(r * k);
    let c = '';
    if (r > 0) {
      c += ` .roundme_sm { border-radius:${R(0.55)}px !important; } .roundme_md { border-radius:${r}px !important; } .roundme_lg { border-radius:${R(1.4)}px !important; } .popup_window { border-radius:${R(1.2)}px !important; } .box_dark { border-radius:${r}px !important; } .ss_button { border-radius:${R(0.8)}px !important; } .grid-item { border-radius:${R(0.9)}px !important; } .ico_itemtype, .smm-miss-btn { border-radius:${R(0.6)}px !important; } .popup_window input:not([type=checkbox]):not([type=radio]), .popup_window select, .popup_window textarea { border-radius:${R(0.6)}px !important; }`;
      c += ` html body .play-panel-panels.play-panel-panels { border-radius:${r}px !important; } .option-box { border-radius:${R(0.7)}px !important; }`;
      if (o.fit) {
        c += ` .popup_window > :first-child { border-top-left-radius:inherit !important; border-top-right-radius:inherit !important; } .popup_window > :last-child { border-bottom-left-radius:inherit !important; border-bottom-right-radius:inherit !important; } .popup_window::before, .popup_window::after { border-radius:inherit !important; } .box_dark > :first-child { border-top-left-radius:inherit !important; border-top-right-radius:inherit !important; } .box_dark > :last-child { border-bottom-left-radius:inherit !important; border-bottom-right-radius:inherit !important; } #chickenNugget { border-radius:${r}px !important; overflow:hidden !important; } #chickenNugget > header, #chickenNugget > footer, #chickenNugget > section { max-width:100%; }`;
        // hijos de cualquier caja redondeada: heredan las esquinas del padre (cabeceras, paneles, casillas)
        const inhT = 'border-top-left-radius:inherit !important;border-top-right-radius:inherit !important;';
        const inhB =
          'border-bottom-left-radius:inherit !important;border-bottom-right-radius:inherit !important;';
        const skip = ':not(.popup_close,.ss_button,svg,canvas,img)';
        c += ` [class*="roundme_"] > :is(header,section,.media-tab-container,[class*="bg_blue"]):first-child${skip} { ${inhT} } [class*="roundme_"] > :is(footer,section,[class*="bg_blue"]):last-child${skip} { ${inhB} } .grid-item > canvas.equip_icon { border-radius:inherit !important; } .grid-item > .item-name { ${inhB} }`;
        // tarjetas de la tienda: la cabecera sigue las esquinas de la tarjeta
        c += ` html body .single-egg-store-item > header, html body .single-egg-store-item .single-egg-store-header { border-top-right-radius:${r}px !important; } html body .single-egg-store-item .single-egg-store-header > svg.egg-store-item-type { border-top-right-radius:${r}px !important; }`;
        // filas de estadísticas
        const sr = R(0.55);
        c += ` html body .stat-wrapper .stat > div:nth-child(1) { border-radius:${sr}px 0 0 ${sr}px !important; } html body .stat-wrapper .stat > div:nth-child(2) { border-radius:0 ${sr}px ${sr}px 0 !important; } html body .stat-wrapper .stat > div:nth-child(3) { border-radius:${sr}px !important; }`;
        // panel de desafíos/noticias: una sola curva. El contenedor recorta y las piezas internas van rectas,
        // así no queda un hueco claro entre dos curvas distintas
        c += ` html body .media-tabs-wrapper.media-tabs-wrapper { border-radius:${R(0.9)}px !important; overflow:hidden !important; } html body .media-tabs-wrapper .media-tab-container.media-tab-container.media-tab-container, html body .media-tabs-wrapper .media-tabs-content.media-tabs-content.media-tabs-content { border-radius:0 !important; } html body .media-tabs-wrapper .media-tab-container > h4 { box-shadow:none !important; }`;
        // desafíos del menú de pausa: el contenedor redondea y recorta la última fila
        c += ` html body .player-challenges-aside.player-challenges-aside:not(.home-screen) { border-radius:${R(0.9)}px !important; overflow:hidden !important; } html body .player-challenges-aside.player-challenges-aside:not(.home-screen) .media-tab-challenges.media-tab-challenges, html body .player-challenges-aside.player-challenges-aside:not(.home-screen) .news-container.news-container, html body .player-challenges-aside.player-challenges-aside:not(.home-screen) .player-challenges-container.player-challenges-container, html body .player-challenges-aside.player-challenges-aside:not(.home-screen) .player-challenge-single.player-challenge-single { border-radius:0 !important; }`;
        // en el inicio va dentro del panel con pestañas: recto, para que encabezado y contenido sean un solo cuadro
        c += ` html body .media-tabs-wrapper .player-challenges-container.player-challenges-container.player-challenges-container, html body .player-challenges-container .player-challenge-single.player-challenge-single.player-challenge-single { border-radius:0 !important; }`;
        // inicio: dentro del panel con pestañas todo va recto, solo redondea el panel de fuera
        c += ` html body .media-tabs-wrapper:not(#smm-x) .media-tab-container, html body .media-tabs-wrapper:not(#smm-x) .media-tabs-content, html body .media-tabs-wrapper:not(#smm-x) .tab-content, html body .media-tabs-wrapper:not(#smm-x) .news-container, html body .media-tabs-wrapper:not(#smm-x) .player-challenges-aside, html body .media-tabs-wrapper:not(#smm-x) .player-challenges-container, html body .media-tabs-wrapper:not(#smm-x) .player-challenge-single { border-radius:0 !important; }`;
        // tarjetas de la tienda: solo la pestaña de arriba a la derecha, con la curva interior del borde
        const hr = Math.max(0, r - 3);
        c += ` html body .single-egg-store-item.single-egg-store-item.single-egg-store-item > header.grid-span-2-start-1, html body .single-egg-store-item.single-egg-store-item.single-egg-store-item .single-egg-store-header { border-top-right-radius:${hr}px !important; }`;
        // el contenedor recorta las esquinas: las piezas internas no deben redondearse por su cuenta
        c += ` html body #chickenNugget > header { border-radius:${r}px ${r}px 0 0 !important; } html body #chickenNugget > section { border-radius:0 !important; } html body #chickenNugget > footer { border-radius:0 0 ${r}px ${r}px !important; } html body #chicknWinner > :first-child, html body #chicknWinner > :last-child { border-radius:0 !important; }`;
      }
      if (o.clip) {
        c += ` .popup_window { background-clip:padding-box !important; } .popup_window:not(:has(.option-box,.ss-dropdown-select,.media-tab-container,.player-challenges-container,.eggshop_image,.bundle-popup-img)) { overflow:hidden !important; } [class*="roundme_"]:not(.popup_window):has(> section, > header, > footer, > .media-tab-container, > [class*="bg_blue"]):not(:has(.option-box,.ss-dropdown-select,.tool-tip,.tool-tip-text,.eggshop_image,.bundle-popup-img)) { overflow:hidden !important; background-clip:padding-box !important; } .grid-item:not(:has(.tool-tip)) { overflow:hidden !important; }`;
      }
      if (o.clipAll) {
        c += ` [class*="roundme_"]:not(:has(.option-box,.ss-dropdown-select,.tool-tip-text,.eggshop_image,.bundle-popup-img)) { overflow:hidden !important; }`;
      }
    }
    if (o.shadows) {
      const sh = (al) => `rgba(var(--smm-shadow,0,0,0),${al})`;
      const many = (sel) =>
        sel
          .split(',')
          .map((x) => 'html body ' + x + ':not(#smm-x)')
          .join(',');
      c += ` ${many('.common-box-shadow:not(h1,h2,h3,h4,h5,h6,p,span,i,b,strong,label,a,img,svg),.option-box,.single-egg-store-item,.media-tabs-wrapper,.player-challenges-aside,#equip_grid .grid-item,.ss_bigtab,.ss_smtab')} { box-shadow:0 4px 14px ${sh(0.28)} !important; }`;
      // las filas de noticias van planas: con sombra unas parecen destacadas
      c += ` ${many('.media-tabs-wrapper .media-item,.media-tabs-wrapper .news_item')} { box-shadow:none !important; }`;
      c += ` ${many('[class*="bevel_"]')} { box-shadow:0 3px 10px var(--smm-bevel,${sh(0.3)}) !important; }`;
      c += ` ${many('.popup_window')} { box-shadow:0 12px 40px ${sh(0.45)} !important; } ${many('.box_dark')} { box-shadow:0 4px 18px ${sh(0.28)} !important; } ${many('.popup_window .box_dark')}, html body #chickenNugget { box-shadow:none !important; }`;
      c += ` html:root { --ss-text-shadow-1:0 .08em .3em ${sh(0.5)} !important; } ${many('.shadow_blue4,.shadow_bluebig5,[class*="text-shadow-"]:not(.text-shadow-none)')} { text-shadow:0 .08em .3em ${sh(0.55)} !important; } ${many('.shadow-filter')} { filter:drop-shadow(0 .1em .25em ${sh(0.45)}) !important; }`;
    }
    if (o.buttons) {
      c += ` .ss_button { transition:filter .15s ease, box-shadow .15s ease, background-color .15s ease; } .ss_button:hover { filter:brightness(1.1); } .ss_button:active { filter:brightness(.95); }`;
    }
    if (o.motion) {
      c += ` .grid-item, .popup_close { transition:filter .15s ease, opacity .15s ease; } .grid-item:hover, .popup_close:hover { filter:brightness(1.12); } .popup_window { animation:smm-fade .2s ease-out; } @keyframes smm-fade { from { opacity:0; } to { opacity:1; } }`;
    }
    if (o.scrollbars) {
      c += ` *::-webkit-scrollbar { width:8px; height:8px; } *::-webkit-scrollbar-track { background:transparent; } *::-webkit-scrollbar-thumb { background:rgba(255,255,255,.28); border-radius:8px; } *::-webkit-scrollbar-thumb:hover { background:rgba(255,255,255,.45); }`;
    }
    if (o.own) {
      if (r > 0) {
        c += ` #smm, #cwt-win, .smm-win { border-radius:${R(0.9)}px !important; } #cwt-corner { border-radius:${R(0.7)}px !important; } #cwt-win .cwt-btn, #cwt-win .cwt-chip, #cwt-win .cwt-badge, #cwt-win .cwt-input, #smm .smm-lang, .smm-win .sw-btn, .smm-win .sw-input, .smm-win .sw-emo { border-radius:${R(0.5)}px !important; } #cwt-win .cwt-check, #smm .smm-check, .smm-win .sw-check { border-radius:${R(0.35)}px !important; }`;
      }
      c += ` #smm, #cwt-win, .smm-win { box-shadow:0 10px 30px rgba(0,0,0,.5), 0 0 0 1px #333 !important; } #smm .smm-row, #cwt-win .cwt-btn, #cwt-win .cwt-chip, #cwt-win .cwt-tab, #smm .smm-lang, .smm-win .sw-btn, .smm-win .sw-row { transition:background-color .15s ease, color .15s ease, border-color .15s ease; }`;
    }
    return c;
  }
  let softStyleEl = null;
  function applySoft() {
    if (!softStyleEl) {
      softStyleEl = document.createElement('style');
      softStyleEl.id = 'smm-soft-style';
      (document.head || document.documentElement).appendChild(softStyleEl);
    }
    softStyleEl.textContent = softCss();
  }
  const softWin = createModuleWindow('soft', 'modSoft', (body, A) => {
    const o = settings.soft;
    const toggleRow = (label, key) => {
      const row = el('div', 'sw-row');
      row.appendChild(el('span', '', label));
      row.appendChild(el('div', 'sw-check' + (o[key] ? ' on' : '')));
      row.onclick = () => {
        o[key] = !o[key];
        saveSettings();
        applySoft();
        softWin.render();
      };
      return row;
    };
    if (A) {
      body.appendChild(toggleRow(t('softOwn'), 'own'));
      body.appendChild(toggleRow(t('softFit'), 'fit'));
      body.appendChild(toggleRow(t('softClip'), 'clip'));
      body.appendChild(toggleRow(t('softClipAll'), 'clipAll'));
      body.appendChild(diagBox(softDiagText));
      return;
    }
    body.appendChild(toggleRow(t('softOn'), 'on'));
    const range = el('div', 'sw-range');
    const head = el('div', 'sw-range-head');
    head.appendChild(el('span', '', t('softRadius')));
    const val = el('b', '', o.radius + ' px');
    head.appendChild(val);
    const input = el('input');
    input.type = 'range';
    input.min = '0';
    input.max = '28';
    input.step = '1';
    input.value = String(o.radius);
    input.oninput = () => {
      o.radius = parseInt(input.value, 10);
      val.textContent = o.radius + ' px';
      applySoft();
    };
    input.onchange = () => saveSettings();
    range.appendChild(head);
    range.appendChild(input);
    body.appendChild(range);
    body.appendChild(toggleRow(t('softButtons'), 'buttons'));
    body.appendChild(toggleRow(t('softShadows'), 'shadows'));
    body.appendChild(toggleRow(t('softMotion'), 'motion'));
    body.appendChild(toggleRow(t('softScroll'), 'scrollbars'));
    const foot = el('div', 'sw-foot');
    foot.appendChild(el('span', 'sw-hint', t('softHint')));
    const reset = el('button', 'sw-btn', t('softReset'));
    reset.onclick = () => {
      settings.soft = defaultSoft();
      saveSettings();
      applySoft();
      softWin.render();
    };
    foot.appendChild(reset);
    body.appendChild(foot);
  });
  registerModule({
    id: 'soft',
    category: { id: 'ui', order: 5, label: () => t('catUi') },
    name: () => t('modSoft'),
    isOpen: () => softWin.isOpen(),
    toggle: () => softWin.toggle(),
  });
  const emojiStyle = document.createElement('style');
  emojiStyle.textContent = ` .smm-win .sw-sec { padding:4px 12px; background:#252525; border-top:1px solid #111; border-bottom:1px solid #111; font-size:10px; font-weight:700; color:#4a9eff; letter-spacing:.8px; text-transform:uppercase; } .smm-win .sw-box { padding:8px 12px; border-bottom:1px solid #1e1e1e; } .smm-win .sw-input { width:100%; background:#141414; color:#ddd; border:1px solid #444; padding:5px 7px; font-size:13px; border-radius:2px; user-select:text; outline:none; } .smm-win .sw-input:focus { border-color:#4a9eff; } .smm-win .sw-emos { display:flex; flex-wrap:wrap; gap:3px; margin-top:6px; } .smm-win .sw-emo { width:28px; height:28px; font-size:16px; line-height:1; background:#222; border:1px solid #333; border-radius:2px; cursor:pointer; } .smm-win .sw-emo:hover { background:#2d2d2d; border-color:#4a9eff; } .smm-win .sw-out { margin-top:8px; padding:6px 7px; background:#141414; border:1px solid #333; border-radius:2px; font:11px/1.4 Consolas, monospace; color:#9fd0ff; word-break:break-all; user-select:text; min-height:26px; } .smm-win .sw-meta { display:flex; align-items:center; justify-content:space-between; margin-top:6px; } .smm-win .sw-note { padding:6px 12px 8px; font-size:10px; color:#777; line-height:1.35; } #smm-emoji-preview { position:fixed; z-index:2147483646; display:none; pointer-events:none; max-width:360px; padding:5px 12px; background:rgba(27,27,27,.95); color:#fff; font:14px 'Segoe UI',Arial,sans-serif; border-left:3px solid #4a9eff; border-radius:6px; box-shadow:0 6px 18px rgba(0,0,0,.45); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } #smm-emoji-preview b { color:#888; font-size:10px; letter-spacing:.6px; text-transform:uppercase; margin-right:8px; } `;
  (document.head || document.documentElement).appendChild(emojiStyle);
  const ENTITY_RE = /&#(?:[xX]([0-9a-fA-F]{1,6})|(\d{1,7}));?/g;
  function validCodePoint(cp) {
    if (!(cp >= 0x20 && cp <= 0x10ffff)) return false;
    if (cp >= 0x7f && cp <= 0x9f) return false;
    if (cp >= 0xd800 && cp <= 0xdfff) return false;
    if (cp === 0x200b || cp === 0x200c || cp === 0x200e || cp === 0x200f) return false;
    if (cp >= 0x202a && cp <= 0x202e) return false;
    if (cp >= 0x2060 && cp <= 0x2064) return false;
    if (cp >= 0x2066 && cp <= 0x2069) return false;
    if (cp === 0xfeff) return false;
    return true;
  }
  function decodeEntities(str) {
    if (typeof str !== 'string' || str.indexOf('&#') === -1) return str;
    return str.replace(ENTITY_RE, (m, hex, dec) => {
      const cp = hex ? parseInt(hex, 16) : parseInt(dec, 10);
      return validCodePoint(cp) ? String.fromCodePoint(cp) : m;
    });
  }
  function encodeEmojis(text) {
    return Array.from(text)
      .map((ch) => {
        const cp = ch.codePointAt(0);
        return cp > 127 ? '&#' + cp + ';' : ch;
      })
      .join('');
  }
  const SKIP_SEL = '#smm, #cwt-win, #cwt-corner, #smm-emoji-preview, .smm-win, script, style, textarea';
  function decodeTextNode(n) {
    const v = n.nodeValue;
    if (!v || v.indexOf('&#') === -1) return;
    const p = n.parentElement;
    if (!p || (p.closest && p.closest(SKIP_SEL))) return;
    const d = decodeEntities(v);
    if (d !== v) n.nodeValue = d;
  }
  function scanTree(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      decodeTextNode(root);
      return;
    }
    if (root.nodeType !== 1) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) decodeTextNode(n);
  }
  let emojiObserver = null;
  function startEmoji() {
    if (!document.body) return;
    if (!emojiObserver) {
      emojiObserver = new MutationObserver((records) => {
        if (!settings.emoji.on) return;
        for (const r of records) {
          if (r.type === 'characterData') decodeTextNode(r.target);
          else r.addedNodes.forEach((n) => scanTree(n));
        }
      });
      emojiObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
    if (settings.emoji.on) scanTree(document.body);
  }
  function sweepEmoji() {
    if (!settings.emoji.on || !settings.emoji.list || !document.body) return;
    scanTree(document.body);
    document.body.querySelectorAll('[title*="&#"], [aria-label*="&#"]').forEach((e) => {
      if (e.closest(SKIP_SEL)) return;
      ['title', 'aria-label'].forEach((a) => {
        const v = e.getAttribute(a);
        if (v && v.indexOf('&#') !== -1) e.setAttribute(a, decodeEntities(v));
      });
    });
  }
  setInterval(() => {
    if (!idle()) sweepEmoji();
  }, 500);
  (function patchCanvas() {
    const proto = W.CanvasRenderingContext2D && W.CanvasRenderingContext2D.prototype;
    if (!proto || proto.__smmEmoji) return;
    ['fillText', 'strokeText', 'measureText'].forEach((fn) => {
      const orig = proto[fn];
      if (typeof orig !== 'function') return;
      proto[fn] = function (text, ...rest) {
        if (
          settings.emoji.on &&
          settings.emoji.canvas &&
          typeof text === 'string' &&
          text.indexOf('&#') !== -1
        ) {
          text = decodeEntities(text);
        }
        return orig.call(this, text, ...rest);
      };
    });
    proto.__smmEmoji = true;
  })();
  let previewEl = null;
  const isNameField = (inp) =>
    /nick|name/i.test([inp.id, inp.name, inp.className, inp.placeholder].join(' '));
  function updatePreview() {
    if (!previewEl) {
      if (!document.body) return;
      previewEl = el('div');
      previewEl.id = 'smm-emoji-preview';
      document.body.appendChild(previewEl);
    }
    if (!settings.emoji.on || !settings.emoji.preview) {
      previewEl.style.display = 'none';
      return;
    }
    const active = document.activeElement;
    const inputs = Array.from(document.querySelectorAll('input[type=text], input:not([type])'));
    const pick =
      inputs.find((i) => i === active && decodeEntities(i.value) !== i.value) ||
      inputs.find((i) => isNameField(i) && decodeEntities(i.value) !== i.value);
    if (!pick) {
      previewEl.style.display = 'none';
      return;
    }
    const r = pick.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) {
      previewEl.style.display = 'none';
      return;
    }
    previewEl.innerHTML = '';
    previewEl.appendChild(el('b', '', t('emojiPreviewLabel')));
    previewEl.appendChild(document.createTextNode(decodeEntities(pick.value)));
    previewEl.style.display = 'block';
    const h = previewEl.offsetHeight;
    const below = r.bottom + 6 + h < window.innerHeight;
    previewEl.style.left = Math.max(4, r.left) + 'px';
    previewEl.style.top = (below ? r.bottom + 6 : Math.max(4, r.top - h - 6)) + 'px';
  }
  setInterval(() => {
    if (!idle()) updatePreview();
  }, 300);
  document.addEventListener('input', () => setTimeout(updatePreview, 0), true);
  let emojiToolText = '';
  const QUICK_EMOJIS = [
    '😀',
    '😂',
    '😎',
    '🥳',
    '😈',
    '💀',
    '👑',
    '🔥',
    '⭐',
    '❤️',
    '🥚',
    '🐔',
    '🐣',
    '🎯',
    '💎',
    '⚡',
    '🌈',
    '🍀',
    '🎮',
    '👻',
    '🤖',
    '🦄',
    '🐱',
    '🍳',
  ];
  async function copyText(txt) {
    try {
      await navigator.clipboard.writeText(txt);
      return true;
    } catch (e) {
      try {
        const ta = document.createElement('textarea');
        ta.value = txt;
        ta.style.cssText = 'position:fixed;opacity:0;left:-999px';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
      } catch (e2) {
        return false;
      }
    }
  }
  const emojiWin = createModuleWindow('emoji', 'modEmoji', (body, A) => {
    const o = settings.emoji;
    const toggleRow = (label, key) => {
      const row = el('div', 'sw-row');
      row.appendChild(el('span', '', label));
      row.appendChild(el('div', 'sw-check' + (o[key] ? ' on' : '')));
      row.onclick = () => {
        o[key] = !o[key];
        saveSettings();
        if (key === 'on' && o.on) startEmoji();
        emojiWin.render();
      };
      return row;
    };
    if (!A) {
      body.appendChild(toggleRow(t('emojiOn'), 'on'));
      body.appendChild(toggleRow(t('emojiPreview'), 'preview'));
      return;
    }
    body.appendChild(toggleRow(t('emojiCanvas'), 'canvas'));
    body.appendChild(toggleRow(t('emojiList'), 'list'));
    body.appendChild(el('div', 'sw-sec', t('emojiTool')));
    const box = el('div', 'sw-box');
    const input = el('input', 'sw-input');
    input.type = 'text';
    input.placeholder = t('emojiPlaceholder');
    input.value = emojiToolText;
    input.spellcheck = false;
    box.appendChild(input);
    const grid = el('div', 'sw-emos');
    QUICK_EMOJIS.forEach((em) => {
      const b = el('button', 'sw-emo', em);
      b.onclick = () => {
        input.value += em;
        refresh();
      };
      grid.appendChild(b);
    });
    box.appendChild(grid);
    const out = el('div', 'sw-out');
    box.appendChild(out);
    const meta = el('div', 'sw-meta');
    const count = el('span', 'sw-hint');
    const copy = el('button', 'sw-btn', t('emojiCopy'));
    copy.onclick = async () => {
      const ok = await copyText(out.textContent);
      copy.textContent = ok ? t('emojiCopied') : '✕';
      setTimeout(() => {
        copy.textContent = t('emojiCopy');
      }, 1200);
    };
    meta.appendChild(count);
    meta.appendChild(copy);
    box.appendChild(meta);
    body.appendChild(box);
    function refresh() {
      emojiToolText = input.value;
      const code = encodeEmojis(input.value);
      out.textContent = code;
      count.textContent = Array.from(code).length + ' ' + t('emojiChars');
    }
    input.oninput = refresh;
    refresh();
    body.appendChild(el('div', 'sw-note', t('emojiNote')));
  });
  registerModule({
    id: 'emoji',
    category: { id: 'emoji', order: 2, label: () => t('catEmoji') },
    name: () => t('modEmoji'),
    isOpen: () => emojiWin.isOpen(),
    toggle: () => emojiWin.toggle(),
  });
  const CNT_PAGES = {
    'EggK-47': 'EggK-47',
    Scrambler: 'Scrambler',
    'Free Ranger': 'Free_Ranger',
    RPEGG: 'RPEGG',
    Whipper: 'Whipper',
    Crackshot: 'Crackshot',
    'Tri-Hard': 'Tri-Hard',
    secondary: 'Cluck_9mm',
    stamp: 'Stamp',
    hat: 'Hat',
    grenade: 'Grenade',
    melee: 'Melee',
  };
  const CNT_TYPES = ['primary', 'secondary', 'stamp', 'hat', 'grenade', 'melee'];
  const cntWiki = {};
  const cntMine = {};
  let cntCurrent = null;
  const cntStyle = document.createElement('style');
  cntStyle.textContent =
    '#equip_panel_right .equip-title[data-contador]::after { content: " (" attr(data-contador) ")"; }';
  (document.head || document.documentElement).appendChild(cntStyle);
  function cntParseWiki(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const names = new Map();
    const add = (name) => {
      name = (name || '').replace(/\[.*?\]/g, '').trim();
      if (!name || name.length > 60 || names.has(norm(name))) return;
      names.set(norm(name), name);
    };
    doc.querySelectorAll('table').forEach((table) => {
      let colName = -1;
      table.querySelectorAll('tr').forEach((row) => {
        const cells = [...row.children];
        const texts = cells.map((c) => c.textContent.trim().toLowerCase());
        const n = texts.findIndex((x) => x === 'name' || x === 'item name');
        if (n !== -1) {
          colName = n;
          return;
        }
        if (colName === -1 || !cells[colName]) return;
        if (row.querySelector('img')) add(cells[colName].textContent);
      });
    });
    if (!names.size) {
      doc.querySelectorAll('.wikia-gallery-item, .gallerybox').forEach((g) => {
        const c = g.querySelector('.lightbox-caption, .gallerytext');
        add(c && c.textContent);
      });
    }
    return [...names.values()];
  }
  function cntRequest(key) {
    if (!CNT_PAGES[key] || cntWiki[key] || typeof GM_xmlhttpRequest !== 'function') return;
    cntWiki[key] = 'cargando';
    const fail = () => {
      cntWiki[key] = 'error';
    };
    GM_xmlhttpRequest({
      method: 'GET',
      url:
        'https://shellshockers.fandom.com/api.php?action=parse&prop=text&format=json&redirects=1&page=' +
        encodeURIComponent(CNT_PAGES[key]),
      timeout: 15000,
      onerror: fail,
      ontimeout: fail,
      onload: (r) => {
        try {
          const list = cntParseWiki(JSON.parse(r.responseText).parse.text['*']);
          cntWiki[key] = list.length ? list : 'error';
        } catch (e) {
          log('Contador', key, e);
          fail();
        }
      },
    });
  }
  function cntUpdate() {
    const panel = document.querySelector('#equip_panel_right');
    const h3 = panel && panel.querySelector('.equip-title');
    if (!h3) return;
    if (W.__smmOwnAll) return;
    if (!settings.count.on) {
      delete h3.dataset.contador;
      return;
    }
    const active = panel.querySelector('.ico_itemtype.selected');
    if (!active) return;
    const type = CNT_TYPES.find((x) => active.classList.contains('type-selector-' + x));
    const title = ((h3.firstChild && h3.firstChild.textContent) || '').trim();
    cntCurrent = type === 'primary' ? title : type;
    if (!cntCurrent) return;
    const search = panel.querySelector('input[name="item-search"]');
    if (!(search && search.value)) {
      const names = [...panel.querySelectorAll('#equip_grid .tool-tip h4')].map((e) => norm(e.textContent));
      if (names.length) cntMine[cntCurrent] = new Set(names);
    }
    if (settings.count.total) cntRequest(cntCurrent);
    if (!cntMine[cntCurrent]) {
      delete h3.dataset.contador;
      return;
    }
    const n = cntMine[cntCurrent].size;
    const list = cntWiki[cntCurrent];
    if (settings.count.total && Array.isArray(list)) {
      const missing = list.filter((nm) => !cntMine[cntCurrent].has(norm(nm))).length;
      h3.dataset.contador = n + '/' + (n + missing);
    } else {
      h3.dataset.contador = n;
    }
  }
  setInterval(() => {
    if (!idle()) cntUpdate();
  }, 300);
  const countWin = createModuleWindow('count', 'modCount', (body) => {
    const o = settings.count;
    const toggleRow = (label, key) => {
      const row = el('div', 'sw-row');
      row.appendChild(el('span', '', label));
      row.appendChild(el('div', 'sw-check' + (o[key] ? ' on' : '')));
      row.onclick = () => {
        o[key] = !o[key];
        saveSettings();
        cntUpdate();
        countWin.render();
      };
      return row;
    };
    body.appendChild(toggleRow(t('countOn'), 'on'));
    body.appendChild(toggleRow(t('countTotal'), 'total'));
    const foot = el('div', 'sw-foot');
    foot.appendChild(el('span', 'sw-hint', t('countHint')));
    body.appendChild(foot);
  });
  registerModule({
    id: 'count',
    category: { id: 'inv', order: 3, label: () => t('catInv') },
    name: () => t('modCount'),
    isOpen: () => countWin.isOpen(),
    toggle: () => countWin.toggle(),
  });
  const OWN_DIST = 2.5; // distancia máxima a la cámara para considerar tuyo un sonido
  const SND = {
    map: null,
    names: [],
    byStart: new Map(),
    total: 0,
    buffer: null,
    origStart: null,
    files: {},
    ruleByName: new Map(),
    detected: 0,
    log: [],
    logVer: 0,
    hook: false,
    mapTries: 0,
    pctx: null,
  };
  function rebuildSoundRules() {
    SND.ruleByName = new Map(settings.sound.rules.map((r) => [r.from, r]));
  }
  function applySoundMap(sm) {
    const map = {},
      by = new Map();
    let total = 0;
    Object.keys(sm).forEach((n) => {
      const e = sm[n];
      if (!e || typeof e.start !== 'number' || typeof e.end !== 'number') return;
      map[n] = { start: e.start, end: e.end };
      by.set(Math.round(e.start * 1000), n);
      if (e.end > total) total = e.end;
    });
    SND.map = map;
    SND.byStart = by;
    SND.total = total;
    SND.names = Object.keys(map).sort();
    sndSyncGrenades();
  }
  async function loadSoundMap() {
    const urls = [];
    if (settings.sound.mapUrl) urls.push(settings.sound.mapUrl);
    try {
      performance.getEntriesByType('resource').forEach((e) => {
        if (/sound/i.test(e.name) && /\.json(\?|$)/i.test(e.name)) urls.push(e.name);
        const m = e.name.match(/^(.*\/sounds?)\.(webm|ogg|mp3)(\?.*)?$/i);
        if (m) urls.push(m[1] + '.json');
      });
    } catch (e) {}
    urls.push(location.origin + '/sound/sounds.json');
    for (const u of Array.from(new Set(urls))) {
      try {
        const r = await fetch(u);
        if (!r.ok) continue;
        const j = await r.json();
        if (j && j.spritemap) {
          applySoundMap(j.spritemap);
          log('Mapa de sonidos:', u, SND.names.length);
          return true;
        }
      } catch (e) {}
    }
    return false;
  }
  function isSpatial(dest) {
    let n = dest,
      i = 0;
    while (n && i++ < 6) {
      if (n.constructor && n.constructor.name === 'PannerNode') return true;
      n = n.__smmOut;
    }
    return false;
  }
  // Posición de un PannerNode o del oyente (tu cámara)
  function audioPos(n) {
    if (n.__smmPos) return n.__smmPos;
    if (n.positionX) return [n.positionX.value, n.positionY.value, n.positionZ.value];
    return null;
  }
  // Un sonido 3D pegado a tu cámara es tuyo
  function isOwnSound(dest, ctx) {
    let n = dest,
      i = 0;
    while (n && i++ < 6) {
      if (n.constructor && n.constructor.name === 'PannerNode') {
        const a = audioPos(n),
          b = audioPos(ctx.listener);
        return !!a && !!b && Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < OWN_DIST;
      }
      n = n.__smmOut;
    }
    return false;
  }
  function recordSound(name, spatial) {
    SND.detected++;
    if (!LG.sndHist) return;
    SND.log = SND.log.filter((x) => !(x.name === name && x.spatial === spatial));
    SND.log.unshift({ name, spatial, ts: Date.now() });
    if (SND.log.length > 12) SND.log.pop();
    SND.logVer++;
  }
  function applySoundRule(node, rule, when, dest) {
    if (!dest) return;
    let buf = null,
      off = 0,
      dur;
    if (rule.kind === 'game') {
      const tg = SND.map && SND.map[rule.to];
      if (!tg || !SND.buffer) return;
      buf = SND.buffer;
      off = tg.start;
      dur = tg.end - tg.start;
    } else if (rule.kind === 'file') {
      buf = SND.files[rule.to];
      if (!buf) return;
    }
    const vol = Math.max(0, Math.min(1, rule.vol));
    try {
      node.disconnect();
    } catch (e) {}
    if (rule.kind === 'mute' || vol === 0) return;
    const ctx = node.context;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    try {
      src.playbackRate.value = node.playbackRate.value;
    } catch (e) {}
    let out = dest;
    if (vol < 1) {
      const g = ctx.createGain();
      g.gain.value = vol;
      g.connect(dest);
      out = g;
    }
    src.connect(out);
    if (rule.kind === 'game') SND.origStart.call(src, when, off, dur);
    else SND.origStart.call(src, when);
    node.__smmRepl = src;
  }
  function soundHook(node, when, offset) {
    if (!SND.map || typeof offset !== 'number') return;
    const buf = node.buffer;
    if (!buf) return;
    if (SND.buffer !== buf) {
      if (Math.abs(buf.duration - SND.total) > 8) return;
      SND.buffer = buf;
    }
    const k = Math.round(offset * 1000);
    const name = SND.byStart.get(k) || SND.byStart.get(k - 1) || SND.byStart.get(k + 1);
    if (!name) return;
    const dest = node.__smmOut;
    const spatial = isSpatial(dest) && !isOwnSound(dest, node.context);
    if (settings.sound.on || soundWin.isOpen()) recordSound(name, spatial);
    if (!settings.sound.on) return;
    const rule = SND.ruleByName.get(name);
    // las granadas se cambian a cualquier distancia; el resto de sonidos lejanos no
    if (spatial && !/grenade|explo/i.test(name)) return;
    if (rule) applySoundRule(node, rule, when, dest);
  }
  (function installAudioHook() {
    const P = W.AudioBufferSourceNode && W.AudioBufferSourceNode.prototype;
    const N = W.AudioNode && W.AudioNode.prototype;
    if (!P || !N || P.__smmSnd) return;
    const origConnect = N.connect,
      origStop = P.stop;
    SND.origStart = P.start;
    // navegadores o motores que usan setPosition en vez de positionX/Y/Z
    [W.PannerNode, W.AudioListener].forEach((C) => {
      const proto = C && C.prototype;
      if (!proto || !proto.setPosition) return;
      const orig = proto.setPosition;
      proto.setPosition = function (x, y, z) {
        this.__smmPos = [x, y, z];
        return orig.apply(this, arguments);
      };
    });
    N.connect = function (dest, ...rest) {
      if (dest && typeof dest === 'object') {
        try {
          this.__smmOut = dest;
        } catch (e) {}
      }
      return origConnect.call(this, dest, ...rest);
    };
    P.stop = function (...a) {
      if (this.__smmRepl) {
        try {
          origStop.apply(this.__smmRepl, a);
        } catch (e) {}
      }
      return origStop.apply(this, a);
    };
    P.start = function (when, offset) {
      try {
        soundHook(this, when, offset);
      } catch (e) {
        log('sonido', e);
      }
      return SND.origStart.apply(this, arguments);
    };
    P.__smmSnd = true;
    SND.hook = true;
  })();
  function idbOpen() {
    return new Promise((res, rej) => {
      const rq = indexedDB.open('smm-sounds', 1);
      rq.onupgradeneeded = () => rq.result.createObjectStore('files');
      rq.onsuccess = () => res(rq.result);
      rq.onerror = () => rej(rq.error);
    });
  }
  async function idbPut(id, data) {
    const db = await idbOpen();
    return new Promise((res, rej) => {
      const tx = db.transaction('files', 'readwrite');
      tx.objectStore('files').put(data, id);
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
    });
  }
  async function idbGet(id) {
    const db = await idbOpen();
    return new Promise((res, rej) => {
      const rq = db.transaction('files').objectStore('files').get(id);
      rq.onsuccess = () => res(rq.result);
      rq.onerror = () => rej(rq.error);
    });
  }
  async function idbDel(id) {
    const db = await idbOpen();
    return new Promise((res) => {
      const tx = db.transaction('files', 'readwrite');
      tx.objectStore('files').delete(id);
      tx.oncomplete = () => res();
      tx.onerror = () => res();
    });
  }
  async function decodeBytes(bytes) {
    const Off = W.OfflineAudioContext || W.webkitOfflineAudioContext;
    return await new Off(1, 1, 44100).decodeAudioData(bytes.slice(0));
  }
  async function loadSoundFiles() {
    for (const f of settings.sound.files) {
      try {
        const bytes = await idbGet(f.id);
        if (bytes) SND.files[f.id] = await decodeBytes(bytes);
      } catch (e) {
        log('audio', f.name, e);
      }
    }
  }
  function startSound() {
    rebuildSoundRules();
    loadSoundFiles();
    const tick = () => {
      if (SND.map || SND.mapTries >= 12) return;
      SND.mapTries++;
      loadSoundMap().then(() => {
        if (!SND.map) setTimeout(tick, 5000);
      });
    };
    tick();
  }
  const SND_WEAPONS = [
    { id: 'eggk47', name: 'EggK-47' },
    { id: 'dozenGauge', name: 'Scrambler' },
    { id: 'csg1', name: 'Free Ranger' },
    { id: 'rpegg', name: 'RPEGG' },
    { id: 'smg', name: 'Whipper' },
    { id: 'm24', name: 'Crackshot' },
    { id: 'aug', name: 'Tri-Hard' },
    { id: 'cluck9mm', name: 'Cluck 9mm' },
    // Granada y Melee: sonido por defecto (snd) + variantes premium (todo lo que cuelga de la familia fam)
    { id: 'grenade', name: 'Grenade', snd: 'grenade', fam: /grenade/i, alts: ['grenade'] },
    {
      id: 'melee',
      name: 'Melee',
      snd: 'melee_wishk_b',
      fam: /^melee/i,
      alts: ['melee_wishk_b', 'melee_wish_b'],
    },
  ];
  const premCache = new Map();
  let premFor = null;
  // Ajusta el sonido por defecto de granada/melee a lo que exista de verdad en el mapa de sonidos
  function sndSyncGrenades() {
    premCache.clear();
    const pool = SND.names.filter((n) => !/^gun_/.test(n));
    SND_WEAPONS.forEach((w) => {
      if (!w.fam || SND.names.indexOf(w.snd) !== -1) return;
      const alt = (w.alts || []).find((n) => SND.names.indexOf(n) !== -1);
      if (alt) {
        w.snd = alt;
        return;
      }
      const fam = pool.filter((n) => w.fam.test(n)).sort((a, b) => a.length - b.length || (a < b ? -1 : 1));
      if (fam.length) w.snd = fam[0];
    });
  }
  const sndDefault = (w) => w.snd || 'gun_' + w.id + '_fire';
  const sndPretty = (x) =>
    x
      .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
      .replace(/([a-zA-Z])(\d)/g, '$1 $2')
      .replace(/^./, (c) => c.toUpperCase());
  function sndFamLabel(w, n, def) {
    let b = n;
    if (n.toLowerCase().indexOf(def.toLowerCase()) === 0) b = n.slice(def.length);
    b = b
      .replace(/^[_\-\s]+/, '')
      .replace(/^(melee|grenade)[_\-\s]*/i, '')
      .replace(/[_\-]+/g, ' ')
      .trim();
    return sndPretty(b || n.replace(/[_\-]+/g, ' '));
  }
  function sndPremium(w) {
    if (premFor !== SND.names) {
      premCache.clear();
      premFor = SND.names;
    }
    if (premCache.has(w.id)) return premCache.get(w.id);
    const out = [];
    if (w.fam) {
      const def = sndDefault(w);
      SND.names.forEach((n) => {
        if (n === def || /^gun_/.test(n) || !w.fam.test(n)) return;
        out.push({ id: n, label: sndFamLabel(w, n, def) });
      });
    } else {
      const re = new RegExp('^gun_' + w.id + '_(.+?)_fire(-old)?$');
      SND.names.forEach((n) => {
        if (n === sndDefault(w)) return;
        const m = n.match(re);
        if (m && m[1] !== 'dry') {
          out.push({ id: n, label: sndPretty(m[1]) + (m[2] ? ' (old)' : '') });
          return;
        }
        if (w.id === 'm24' && n === 'gun_m24_fire_m24_8bit') out.push({ id: n, label: '8-bit' });
      });
    }
    premCache.set(w.id, out);
    return out;
  }
  const sndPremiumSet = () => {
    const st = new Set();
    SND_WEAPONS.forEach((w) => sndPremium(w).forEach((p) => st.add(p.id)));
    return st;
  };
  function sndFriendly(name) {
    for (const w of SND_WEAPONS) {
      if (name === sndDefault(w)) return t('sndWeapon')(w.name);
      const p = sndPremium(w).find((x) => x.id === name);
      if (p) return w.name + ' · ' + p.label;
    }
    return name;
  }
  function sndValueLabel(v) {
    if (v === 'mute') return t('sndMute');
    if (v.indexOf('g:') === 0) return sndFriendly(v.slice(2));
    if (v.indexOf('f:') === 0) {
      const f = settings.sound.files.find((x) => x.id === v.slice(2));
      return f ? f.name : '?';
    }
    return t('sndOriginal');
  }
  function sndRuleValue(from) {
    const r = settings.sound.rules.find((x) => x.from === from);
    if (!r) return '';
    return r.kind === 'mute' ? 'mute' : (r.kind === 'game' ? 'g:' : 'f:') + r.to;
  }
  function sndSetRule(from, value) {
    const o = settings.sound;
    o.rules = o.rules.filter((r) => r.from !== from);
    const vol = Math.max(0, Math.min(1, o.vol / 100)),
      sp = !/^gun_/.test(from); // sp: también aplica a sonidos con posición
    if (value === 'mute') o.rules.push({ id: from, from, kind: 'mute', to: '', vol: 0, sp });
    else if (value.indexOf('g:') === 0)
      o.rules.push({ id: from, from, kind: 'game', to: value.slice(2), vol, sp });
    else if (value.indexOf('f:') === 0)
      o.rules.push({ id: from, from, kind: 'file', to: value.slice(2), vol, sp });
    saveSettings();
    rebuildSoundRules();
    soundWin.render();
  }
  const soundStyle = document.createElement('style');
  soundStyle.textContent = ` #smm-win-sound { width:380px; } .smm-win .sw-scroll { max-height:480px; overflow-y:auto; } .smm-win .sw-snd { font-size:12px; color:#ddd; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; flex:1; min-width:0; } .smm-win .sw-mini { width:165px; padding:3px 4px; font-size:11px; } .smm-win select.sw-input { padding:4px 5px; } .smm-win .sw-play { width:26px; padding:3px 0; font-size:10px; text-align:center; } .smm-win .sw-click { cursor:pointer; } .smm-win .sw-err { color:#ff8a80; font-size:10px; padding:4px 12px; } .smm-win .sw-x2 { background:transparent; border:none; color:#888; cursor:pointer; font-size:12px; } .smm-win .sw-x2:hover { color:#ff5f57; } .smm-win .sw-mono { font:11px Consolas, monospace; color:#9fd0ff; } .smm-win .sw-btns { display:flex; gap:6px; margin-top:8px; } .smm-win .sw-btns .sw-btn { flex:1; padding:5px 8px; } .smm-win .sw-label { font-size:10px; color:#777; margin:0 0 3px; text-transform:uppercase; letter-spacing:.5px; } `;
  (document.head || document.documentElement).appendChild(soundStyle);
  let sndMsg = '',
    sndPendingFor = '',
    sndScrollTop = 0,
    sndFileEl = null;
  let sndLastBox = null,
    sndStatusEl = null,
    sndShownVer = -1;
  const sndOpenGroups = {};
  let sndQuery = '';
  function sndStatusText() {
    return (
      t('sndMap') +
      ': ' +
      (SND.map ? t('sndLoaded') + ' (' + SND.names.length + ')' : t('sndNotLoaded')) +
      ' · ' +
      t('sndDetected') +
      ': ' +
      SND.detected
    );
  }
  function sndOption(label, value) {
    const o = el('option', '', label);
    o.value = value;
    return o;
  }
  function sndGroup(label) {
    const g = document.createElement('optgroup');
    g.label = label;
    return g;
  }
  function sndFillOptions(sel, current, own) {
    sel.appendChild(sndOption(t('sndOriginal'), ''));
    sel.appendChild(sndOption(t('sndMute'), 'mute'));
    const g1 = sndGroup(t('sndGrpWeapons'));
    SND_WEAPONS.forEach((w) => {
      if (sndDefault(w) !== own) g1.appendChild(sndOption(t('sndWeapon')(w.name), 'g:' + sndDefault(w)));
    });
    sel.appendChild(g1);
    if (settings.sound.files.length) {
      const g2 = sndGroup(t('sndGrpFiles'));
      settings.sound.files.forEach((f) => g2.appendChild(sndOption(f.name, 'f:' + f.id)));
      sel.appendChild(g2);
    }
    if (settings.sound.adv) {
      const g3 = sndGroup(t('sndGrpPremium'));
      SND_WEAPONS.forEach((w) =>
        sndPremium(w).forEach((p) => {
          if (p.id !== own) g3.appendChild(sndOption(w.name + ' · ' + p.label, 'g:' + p.id));
        }),
      );
      if (g3.children.length) sel.appendChild(g3);
    }
    sel.appendChild(sndOption(t('sndAddFile'), '+file'));
    sel.value = current;
    if (sel.value !== current) {
      sel.appendChild(sndOption(sndValueLabel(current), current));
      sel.value = current;
    }
  }
  function sndFileInput() {
    if (sndFileEl || !document.body) return sndFileEl;
    sndFileEl = el('input');
    sndFileEl.type = 'file';
    sndFileEl.accept = 'audio/*';
    sndFileEl.style.display = 'none';
    sndFileEl.onchange = () => {
      const f = sndFileEl.files && sndFileEl.files[0];
      sndFileEl.value = '';
      if (f) sndAddFile(f, sndPendingFor);
    };
    document.body.appendChild(sndFileEl);
    return sndFileEl;
  }
  async function sndAddFile(file, forName) {
    sndMsg = '';
    let newId = '';
    try {
      if (file.size > 4 * 1024 * 1024) {
        sndMsg = t('sndFileBig');
      } else {
        const bytes = await file.arrayBuffer();
        const buf = await decodeBytes(bytes);
        if (buf.duration > 20) {
          sndMsg = t('sndFileLong');
        } else {
          newId = 'f' + Date.now().toString(36);
          await idbPut(newId, bytes);
          SND.files[newId] = buf;
          settings.sound.files.push({ id: newId, name: file.name.slice(0, 40) });
          saveSettings();
        }
      }
    } catch (e) {
      sndMsg = t('sndFileBad');
    }
    if (newId && forName) sndSetRule(forName, 'f:' + newId);
    else soundWin.render();
  }
  async function sndDeleteFile(id) {
    settings.sound.files = settings.sound.files.filter((f) => f.id !== id);
    settings.sound.rules = settings.sound.rules.filter((r) => !(r.kind === 'file' && r.to === id));
    delete SND.files[id];
    await idbDel(id);
    saveSettings();
    rebuildSoundRules();
    soundWin.render();
  }
  function sndPlayRow(from) {
    const v = sndRuleValue(from);
    if (v === 'mute') return;
    let buf = null,
      off = 0,
      dur,
      vol = 1;
    if (v === '' || v.indexOf('g:') === 0) {
      const name = v === '' ? from : v.slice(2);
      const tg = SND.map && SND.map[name];
      if (!tg || !SND.buffer) {
        sndMsg = t('sndNoPreview');
        soundWin.render();
        return;
      }
      buf = SND.buffer;
      off = tg.start;
      dur = tg.end - tg.start;
    } else {
      buf = SND.files[v.slice(2)];
      if (!buf) return;
    }
    if (v !== '') vol = settings.sound.vol / 100;
    try {
      const AC = W.AudioContext || W.webkitAudioContext;
      if (!SND.pctx) SND.pctx = new AC();
      if (SND.pctx.state === 'suspended') SND.pctx.resume();
      const src = SND.pctx.createBufferSource();
      src.buffer = buf;
      const g = SND.pctx.createGain();
      g.gain.value = vol;
      src.connect(g);
      g.connect(SND.pctx.destination);
      const go = SND.origStart || src.start;
      if (dur !== undefined) go.call(src, 0, off, dur);
      else go.call(src, 0);
    } catch (e) {
      log('preview', e);
    }
  }
  function sndRow(label, from) {
    const row = el('div', 'sw-row static');
    row.dataset.snd = from;
    row.appendChild(el('span', 'sw-snd', label));
    const sel = el('select', 'sw-input sw-mini');
    sndFillOptions(sel, sndRuleValue(from), from);
    sel.onchange = () => {
      const v = sel.value;
      if (v === '+file') {
        sndPendingFor = from;
        const fi = sndFileInput();
        if (fi) fi.click();
        sel.value = sndRuleValue(from);
        return;
      }
      sndSetRule(from, v);
    };
    row.appendChild(sel);
    const play = el('button', 'sw-btn sw-play', '▶');
    play.title = t('sndPlay');
    play.onclick = () => sndPlayRow(from);
    row.appendChild(play);
    return row;
  }
  function sndJump(name) {
    const o = settings.sound;
    if (!o.sec) o.sec = {};
    if (SND_WEAPONS.some((x) => sndDefault(x) === name)) o.sec.weapons = true;
    else {
      const pw = SND_WEAPONS.find((x) => sndPremium(x).some((p) => p.id === name));
      if (pw) {
        o.adv = true;
        sndOpenGroups[pw.id] = true;
      } else if (/^gun_/.test(name)) o.adv = true;
      else {
        o.sec.others = true;
        sndQuery = name;
      }
    }
    saveSettings();
    soundWin.render();
    setTimeout(() => {
      const sel = '[data-snd="' + (typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(name) : name) + '"]';
      const t0 = document.querySelector(sel);
      if (t0) {
        t0.scrollIntoView({ block: 'center' });
        t0.style.outline = '2px solid #ffc928';
        setTimeout(() => {
          t0.style.outline = '';
        }, 2200);
      }
    }, 80);
  }
  function fillSoundLast() {
    if (!sndLastBox) return;
    if (sndLastBox.contains(document.activeElement)) return; // no cerrar un desplegable que estás usando
    sndLastBox.innerHTML = '';
    if (!LG.sndHist || !SND.log.length) {
      sndLastBox.appendChild(
        el(
          'div',
          'sw-note',
          LG.sndHist
            ? t('sndNone')
            : settings.lang === 'es'
              ? 'Historial desactivado en Ajustes'
              : 'History disabled in Settings',
        ),
      );
    } else {
      (LG.sndHist ? SND.log : []).slice(0, 8).forEach((x) => {
        const row = sndRow(sndFriendly(x.name) + (x.spatial ? ' · ' + t('sndOther') : ''), x.name);
        row.removeAttribute('data-snd');
        const go = el('button', 'sw-btn sw-play', '↗');
        go.title = t('sndGo');
        go.onclick = () => sndJump(x.name);
        row.appendChild(go);
        sndLastBox.appendChild(row);
      });
    }
    sndShownVer = SND.logVer;
  }
  setInterval(() => {
    if (!soundWin.isOpen()) return;
    if (sndStatusEl) sndStatusEl.textContent = sndStatusText();
    if (sndLastBox && sndShownVer !== SND.logVer) fillSoundLast();
  }, 400);
  const soundWin = createModuleWindow('sound', 'modSound', (body) => {
    const o = settings.sound;
    if (!o.sec || typeof o.sec !== 'object') o.sec = {};
    const wrap = el('div', 'sw-scroll');
    body.appendChild(wrap);
    wrap.addEventListener('scroll', () => {
      sndScrollTop = wrap.scrollTop;
    });
    const onRow = el('div', 'sw-row');
    onRow.appendChild(el('span', '', t('sndOn')));
    onRow.appendChild(el('div', 'sw-check' + (o.on ? ' on' : '')));
    onRow.onclick = () => {
      o.on = !o.on;
      saveSettings();
      soundWin.render();
    };
    wrap.appendChild(onRow);
    if (!SND.map) wrap.appendChild(el('div', 'sw-note', t('sndMapMissing')));
    if (sndMsg) wrap.appendChild(el('div', 'sw-err', sndMsg));
    // volumen general de los sonidos cambiados
    const range = el('div', 'sw-range');
    const head = el('div', 'sw-range-head');
    head.appendChild(el('span', '', t('sndVol')));
    const val = el('b', '', o.vol + '%');
    head.appendChild(val);
    const input = el('input');
    input.type = 'range';
    input.min = '0';
    input.max = '100';
    input.step = '5';
    input.value = String(o.vol);
    input.oninput = () => {
      o.vol = parseInt(input.value, 10);
      val.textContent = o.vol + '%';
      o.rules.forEach((r) => {
        if (r.kind !== 'mute') r.vol = o.vol / 100;
      });
      rebuildSoundRules();
    };
    input.onchange = () => saveSettings();
    range.appendChild(head);
    range.appendChild(input);
    wrap.appendChild(range);

    // cada bloque es un desplegable (Premium reutiliza o.adv; el resto se guarda en o.sec)
    const isOpen = (k) => (k === 'premium' ? !!o.adv : k in o.sec ? !!o.sec[k] : k === 'weapons');
    const section = (k, label) => {
      const open = isOpen(k);
      const h = el('div', 'sw-sec sw-click', (open ? '▾ ' : '▸ ') + label);
      h.onclick = () => {
        if (k === 'premium') o.adv = !open;
        else o.sec[k] = !open;
        saveSettings();
        soundWin.render();
      };
      wrap.appendChild(h);
      return open;
    };
    const defaults = new Set(SND_WEAPONS.map(sndDefault));
    const premSet = sndPremiumSet();
    sndStatusEl = null;
    sndLastBox = null;

    // 1 · Sonido de disparo de cada arma (por defecto; incluye granada y melee)
    if (section('weapons', t('sndHead')))
      SND_WEAPONS.forEach((w) => wrap.appendChild(sndRow(t('sndWeapon')(w.name), sndDefault(w))));

    // 2 · Premium (armas, granada y melee)
    const hiddenRules = o.rules.filter(
      (r) => premSet.has(r.from) || (!defaults.has(r.from) && /^gun_/.test(r.from)),
    );
    if (section('premium', t('sndAdvanced'))) {
      wrap.appendChild(el('div', 'sw-note', t('sndPremiumNote')));
      SND_WEAPONS.forEach((w) => {
        const list = sndPremium(w);
        if (!list.length) return;
        const open = !!sndOpenGroups[w.id];
        const gh = el(
          'div',
          'sw-row sw-click',
          (open ? '▾ ' : '▸ ') + t('sndPremiumOf') + ' · ' + w.name + ' (' + list.length + ')',
        );
        gh.onclick = () => {
          sndOpenGroups[w.id] = !open;
          soundWin.render();
        };
        wrap.appendChild(gh);
        if (open) list.forEach((p) => wrap.appendChild(sndRow(w.name + ' · ' + p.label, p.id)));
      });
      const others = o.rules.filter(
        (r) => !defaults.has(r.from) && /^gun_/.test(r.from) && !premSet.has(r.from),
      );
      if (others.length) {
        wrap.appendChild(el('div', 'sw-sec', t('sndOtherRules')));
        others.forEach((r) => {
          const row = el('div', 'sw-row static');
          row.appendChild(el('span', 'sw-snd sw-mono', r.from + ' → ' + sndValueLabel(sndRuleValue(r.from))));
          const x = el('button', 'sw-x2', '✕');
          x.onclick = () => sndSetRule(r.from, '');
          row.appendChild(x);
          wrap.appendChild(row);
        });
      }
    } else if (hiddenRules.length) wrap.appendChild(el('div', 'sw-note', t('sndHidden')(hiddenRules.length)));

    // 3 · Otros (el resto de sonidos del juego + mis audios)
    if (section('others', t('sndOthers'))) {
      const qb = el('div', 'sw-box');
      const q = el('input', 'sw-input');
      q.type = 'text';
      q.placeholder = t('sndSearch');
      q.value = sndQuery;
      q.spellcheck = false;
      qb.appendChild(q);
      wrap.appendChild(qb);
      const olist = el('div');
      wrap.appendChild(olist);
      // «Otros» = todo lo que no es un arma «gun…», ni un sonido por defecto, ni uno premium (arma, granada o melee)
      const isListed = (n) => /^gun_/.test(n) || defaults.has(n) || premSet.has(n);
      const fillOthers = () => {
        olist.innerHTML = '';
        const qq = sndQuery.trim().toLowerCase();
        const pool = SND.names.filter((n) => !isListed(n));
        const names = (qq ? pool.filter((n) => n.toLowerCase().indexOf(qq) !== -1) : pool).slice(0, 300);
        if (!names.length) olist.appendChild(el('div', 'sw-note', t('sndOthersHint')));
        names.forEach((n) => olist.appendChild(sndRow(n, n)));
      };
      q.oninput = () => {
        sndQuery = q.value;
        fillOthers();
      };
      fillOthers();

      if (o.files.length) {
        wrap.appendChild(el('div', 'sw-label', t('sndGrpFiles')));
        o.files.forEach((f) => {
          const row = el('div', 'sw-row static');
          row.appendChild(el('span', 'sw-snd', f.name));
          const x = el('button', 'sw-x2', '✕');
          x.onclick = () => sndDeleteFile(f.id);
          row.appendChild(x);
          wrap.appendChild(row);
        });
      }
    }

    // 4 · Registro de sonidos (antes «Diagnóstico»)
    if (section('log', t('sndDiag'))) {
      sndStatusEl = el('div', 'sw-note', sndStatusText());
      wrap.appendChild(sndStatusEl);
      wrap.appendChild(el('div', 'sw-label', t('sndLast')));
      sndLastBox = el('div');
      wrap.appendChild(sndLastBox);
      fillSoundLast();
    }

    // 5 · Dirección del mapa de sonidos (JSON)
    if (section('map', t('sndMapUrl'))) {
      const urlBox = el('div', 'sw-box');
      const uin = el('input', 'sw-input');
      uin.type = 'text';
      uin.placeholder = 'auto';
      uin.spellcheck = false;
      uin.value = o.mapUrl;
      uin.onchange = () => {
        o.mapUrl = uin.value.trim();
        saveSettings();
      };
      urlBox.appendChild(uin);
      const ub = el('div', 'sw-btns');
      const reload = el('button', 'sw-btn', t('sndReload'));
      reload.onclick = () => {
        SND.mapTries = 0;
        loadSoundMap().then(() => soundWin.render());
      };
      ub.appendChild(reload);
      urlBox.appendChild(ub);
      wrap.appendChild(urlBox);
    }

    wrap.appendChild(el('div', 'sw-note', t('sndNote')));
    wrap.scrollTop = sndScrollTop;
  });
  registerModule({
    id: 'sound',
    category: { id: 'audio', order: 4, label: () => t('catAudio') },
    name: () => t('modSound'),
    isOpen: () => soundWin.isOpen(),
    toggle: () => soundWin.toggle(),
  });
  Object.assign(I18N.es, {
    modRecolor: 'Recolor de armas',
    rcOn: 'Activar recolor de armas',
    rcItem: 'Colores del objeto',
    rcFollow: 'Selección automática (arma equipada)',
    rcEmpty: 'Equipa o mira un objeto para ver sus colores.',
    rcOffNote: 'Actívalo y pulsa «Guardar y recargar» para elegir colores.',
    rcReset: 'Restaurar este objeto',
    rcApply: 'Guardar y recargar',
    rcNote: 'Solo lo ves tú. Los cambios se aplican al recargar.',
    modSwap: 'Cambiar modelo de arma',
    rcUpload: 'Subir .glb',
    rcDownload: 'Descargar original',
    rcRemove: 'Quitar mi modelo',
    rcPickItem: '— elige un objeto —',
    rcChoose: 'Primero elige un objeto en la lista.',
    rcNotGlb: 'Ese archivo no es un .glb.',
    rcNoOrig: 'Aún no tengo el original: recarga y mira ese objeto.',
    rcSaved: (g) => 'Modelo guardado para ' + g + '. Pulsa «Guardar y recargar».',
    rcRemoved: 'Quitado. Pulsa «Guardar y recargar».',
    rcFail: 'No se pudo: ',
    swActive: 'Modelos cambiados',
    swNote: 'Mira o equipa un objeto para que aparezca en la lista. Solo lo ves tú.',
    modPresets: 'Presets guardados',
    prName: 'Nombre del preset',
    prSave: 'Guardar actual',
    prUse: 'Aplicar',
    prNone: 'Aún no hay presets.',
    prNote:
      'Guarda juntos el recolor, la combinación de sombreros (la ya guardada) y los modelos cambiados. Aplicar reemplaza los actuales y recarga.',
    bkTitle: 'Copia de seguridad',
    bkSave: 'Descargar configuración',
    bkLoad: 'Restaurar',
    bkBad: 'Ese archivo no es una copia válida.',
    bkFail: 'No se pudo crear o restaurar la copia.',
    bkNote:
      'Guarda ajustes, temas, presets, audios, imágenes y modelos en un archivo. No incluye el código del script.',
  });
  Object.assign(I18N.en, {
    modRecolor: 'Weapon recolor',
    rcOn: 'Enable weapon recolor',
    rcItem: 'Item colors',
    rcFollow: 'Automatic selection (equipped weapon)',
    rcEmpty: 'Equip or look at an item to see its colors.',
    rcOffNote: 'Enable it and press “Save and reload” to pick colors.',
    rcReset: 'Restore this item',
    rcApply: 'Save and reload',
    rcNote: 'Only you see it. Changes apply after reloading.',
    modSwap: 'Swap weapon model',
    rcUpload: 'Upload .glb',
    rcDownload: 'Download original',
    rcRemove: 'Remove my model',
    rcPickItem: '— pick an item —',
    rcChoose: 'Pick an item in the list first.',
    rcNotGlb: 'That file is not a .glb.',
    rcNoOrig: 'I don’t have the original yet: reload and look at that item.',
    rcSaved: (g) => 'Model saved for ' + g + '. Press “Save and reload”.',
    rcRemoved: 'Removed. Press “Save and reload”.',
    rcFail: 'Failed: ',
    swActive: 'Swapped models',
    swNote: 'Look at or equip an item to get it in the list. Only you see it.',
    modPresets: 'Saved presets',
    prName: 'Preset name',
    prSave: 'Save current',
    prUse: 'Apply',
    prNone: 'No presets yet.',
    prNote:
      'Saves the recolor, the hat combo (the saved one) and the swapped models together. Applying replaces the current ones and reloads.',
    bkTitle: 'Backup',
    bkSave: 'Download configuration',
    bkLoad: 'Restore',
    bkBad: 'That file is not a valid backup.',
    bkFail: 'Could not create or restore the backup.',
    bkNote:
      'Saves settings, themes, presets, audio, images and models to a file. It does not include the script code.',
  });
  const recStyle = document.createElement('style');
  recStyle.textContent = ` .smm-win .sw-btn.on { background:#4a9eff; color:#fff; border-color:#4a9eff; } .smm-win textarea.sw-input { font:10px Consolas, monospace; resize:vertical; margin-top:6px; } .smm-win .rc-color { width:46px; height:24px; border:1px solid #444; background:#141414; cursor:pointer; padding:0; } `;
  (document.head || document.documentElement).appendChild(recStyle);
  function rcButtons(parent, list) {
    const box = el('div', 'sw-box'),
      btns = el('div', 'sw-btns');
    btns.style.marginTop = '0';
    list.forEach(([label, fn]) => {
      const b = el('button', 'sw-btn', label);
      b.onclick = fn;
      btns.appendChild(b);
    });
    box.appendChild(btns);
    parent.appendChild(box);
  }
  function rcToggle(body, label, on, fn) {
    const r = el('div', 'sw-row');
    r.appendChild(el('span', '', label));
    r.appendChild(el('div', 'sw-check' + (on ? ' on' : '')));
    r.onclick = fn;
    body.appendChild(r);
  }
  const rcReload = () => {
    rcStore();
    W.location.reload();
  };
  // Vistas previas 3D de otras ventanas (recolor, sombreros): un canvas por ventana que se reutiliza entre repintados
  const SMP = {};
  function smmPrev(key, w, h) {
    if (!SMP[key]) {
      const c = el('canvas', 'stk-view');
      c.width = w;
      c.height = h;
      SMP[key] = { canvas: c, pv: stkMakePreview(c), tok: 0 };
    }
    return SMP[key];
  }
  const NXO = {};
  function nxSplit(body) {
    const root = el('div', 'nx-split'),
      left = el('div', 'nx-left'),
      right = el('div', 'nx-right');
    root.appendChild(left);
    root.appendChild(right);
    body.appendChild(root);
    return { root, left, right };
  }
  function nxSec(parent, key, title, fill) {
    const sec = el('div', 'nx-sec' + (NXO[key] === false ? ' closed' : '')),
      h = el('div', 'nx-sec-h'),
      b = el('div', 'nx-sec-b');
    const ch = el('span', '', NXO[key] === false ? '▸' : '▾');
    h.appendChild(el('span', '', title));
    h.appendChild(ch);
    h.onclick = () => {
      sec.classList.toggle('closed');
      const c = sec.classList.contains('closed');
      NXO[key] = !c;
      ch.textContent = c ? '▸' : '▾';
    };
    sec.appendChild(h);
    sec.appendChild(b);
    parent.appendChild(sec);
    fill(b);
    return b;
  }
  function nxPreview(left, P3, label, extraBtns) {
    left.appendChild(el('div', 'sw-label', label));
    const v = el('div', 'nx-view');
    v.appendChild(P3.canvas);
    left.appendChild(v);
    rcButtons(left, [
      [t('stkViewR'), () => P3.pv.view(-Math.PI / 2)],
      [t('stkViewL'), () => P3.pv.view(Math.PI / 2)],
    ]);
    left.appendChild(el('div', 'sw-note', t('stkViewHint')));
  }
  // Recolor: la malla original del arma (la que guarda el motor) con los colores elegidos puestos en vivo
  const RCP = new Map();
  async function rcMeshFor(name) {
    if (RCP.has(name)) return RCP.get(name);
    let r = null;
    try {
      const bytes = rcDb ? await rcDb('get', 'orig:' + name) : null;
      if (bytes && stkApi && stkApi.meshOf) r = stkApi.meshOf(new Uint8Array(bytes));
    } catch (e) {
      r = null;
    }
    if (r) RCP.set(name, r);
    return r;
  }
  function rcRecolored(mesh, name) {
    const map = RC.map[name] || {};
    if (!Object.keys(map).length) return mesh.col;
    const out = new Float32Array(mesh.col.length);
    const toS = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055);
    const toL = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
    const q = (v) => Math.round(Math.min(1, Math.max(0, toS(v))) * 15) * 17;
    const hx = (v) => v.toString(16).padStart(2, '0');
    for (let i = 0; i < mesh.col.length; i += 3) {
      const r = mesh.col[i],
        g = mesh.col[i + 1],
        b = mesh.col[i + 2],
        to = map['#' + hx(q(r)) + hx(q(g)) + hx(q(b))];
      if (to) {
        const n = parseInt(to.slice(1), 16);
        out[i] = toL((n >> 16) / 255);
        out[i + 1] = toL(((n >> 8) & 255) / 255);
        out[i + 2] = toL((n & 255) / 255);
      } else {
        out[i] = r;
        out[i + 1] = g;
        out[i + 2] = b;
      }
    }
    return out;
  }
  const recolorWin = createModuleWindow('recolor', 'modRecolor', (body) => {
    const es = settings.lang === 'es';
    rcToggle(body, t('rcOn'), RC.on, () => {
      RC.on = !RC.on;
      rcStore();
      recolorWin.render();
    });
    if (!RC.on) {
      body.appendChild(el('div', 'sw-note', t('rcOffNote')));
      rcButtons(body, [[t('rcApply'), rcReload]]);
      body.appendChild(el('div', 'sw-note', t('rcNote')));
      return;
    }
    const sp = nxSplit(body),
      name = RCS.current,
      colors = RCS.seen.get(name);
    nxSec(sp.right, 'rc-gun', t('rcItem'), (b) => {
      b.appendChild(
        el(
          'div',
          'sw-note',
          es
            ? 'Haz clic en un arma del inventario para elegirla.'
            : 'Click a weapon in the inventory to pick it.',
        ),
      );
      if (RCS.current) b.appendChild(el('div', 'sw-label', rcNames[RCS.current] || RCS.current));
      if (RCS.msg2)
        b.appendChild(el('div', 'sw-note', (es ? 'No pude identificar ' : 'Could not identify ') + RCS.msg2));
      if (!colors) b.appendChild(el('div', 'sw-note', t('rcEmpty')));
    });
    if (!colors) {
      sp.left.style.display = 'none';
      sp.root.style.gridTemplateColumns = '1fr';
    } else {
      const icon = smmIconFor(name),
        pv = el('canvas'),
        P3 = smmPrev('recolor', 640, 480),
        info = el('div', 'sw-note');
      pv.style.cssText = 'display:block;margin:6px auto;width:170px;height:170px;object-fit:contain;';
      const draw = async () => {
        if (!P3.pv.ok) {
          if (icon) rcDrawPreview(pv, icon, name, colors);
          return;
        }
        const my = ++P3.tok;
        const m = RCP.get(name) || (await rcMeshFor(name));
        if (my !== P3.tok || RCS.current !== name) return;
        if (m) {
          P3.pv.setScene([{ mesh: m.mesh, col: rcRecolored(m.mesh, name) }]);
          info.textContent = '';
          return;
        }
        const sm = STK.meshes.get(name);
        if (sm) {
          P3.pv.setScene([{ mesh: sm }]);
          info.textContent = t('prevApplied');
        } else {
          P3.pv.setScene([]);
          info.textContent = t('prevNoGun');
        }
      };
      if (P3.pv.ok) nxPreview(sp.left, P3, t('prev3d'));
      else {
        sp.left.appendChild(el('div', 'sw-label', t('prev3d')));
        if (icon) sp.left.appendChild(pv);
      }
      sp.left.appendChild(info);
      draw();
      rcButtons(sp.left, [
        [t('rcApply'), rcReload],
        [
          t('rcReset'),
          () => {
            delete RC.map[name];
            rcStore();
            recolorWin.render();
          },
        ],
      ]);
      sp.left.appendChild(el('div', 'sw-note', t('rcNote')));
      nxSec(sp.right, 'rc-colors', es ? 'Colores' : 'Colors', (b) => {
        colors.forEach((key) => {
          const row = el('div', 'sw-row static'),
            old = el('span');
          old.style.cssText = 'width:28px;height:20px;border:2px solid #fff;background:' + key;
          const input = el('input', 'rc-color');
          input.type = 'color';
          input.value = (RC.map[name] || {})[key] || key;
          input.onchange = () => {
            (RC.map[name] || (RC.map[name] = {}))[key] = input.value;
            rcStore();
            draw();
            input.blur();
          };
          row.appendChild(old);
          row.appendChild(el('span', '', '→'));
          row.appendChild(input);
          b.appendChild(row);
        });
      });
    }
    if (!colors)
      nxSec(sp.right, 'rc-act', es ? 'Aplicar' : 'Apply', (b) => {
        rcButtons(b, [[t('rcApply'), rcReload]]);
        b.appendChild(el('div', 'sw-note', t('rcNote')));
      });
  });
  // ── Cambiar modelo de arma ──
  const rcKeys = async () => (rcDb ? Array.from(await rcDb('getAllKeys')).map(String) : []);
  async function swRefresh() {
    try {
      RCS.swaps = (await rcKeys()).filter((k) => k.startsWith('swap:')).map((k) => k.slice(5));
    } catch (e) {
      RCS.swaps = [];
    }
    swapWin.render();
  }
  function swSay(msg) {
    RCS.msg = msg;
    swRefresh();
  }
  let swFileEl = null,
    swFileFor = '';
  function swChooseFile() {
    if (!RCS.swap) return swSay(t('rcChoose'));
    swFileFor = RCS.swap;
    if (!swFileEl) {
      swFileEl = el('input');
      swFileEl.type = 'file';
      swFileEl.accept = '.glb';
      swFileEl.style.display = 'none';
      swFileEl.onchange = async () => {
        const file = swFileEl.files && swFileEl.files[0],
          g = swFileFor;
        swFileEl.value = '';
        if (!file || !g) return;
        try {
          const bytes = new Uint8Array(await file.arrayBuffer());
          if (new TextDecoder().decode(bytes.subarray(0, 4)) !== 'glTF') return swSay(t('rcNotGlb'));
          let model = bytes;
          if (g.startsWith('gun_')) {
            const base = await rcDb('get', 'orig:' + g);
            if (!base) return swSay(t('rcNoOrig'));
            model = rcDb.adapt(base, bytes);
          }
          await rcDb('put', 'swap:' + g, model);
          swSay(t('rcSaved')(g));
        } catch (e) {
          swSay(t('rcFail') + e.message);
        }
      };
      document.body.appendChild(swFileEl);
    }
    swFileEl.click();
  }
  async function swRemove(g) {
    if (!g) return swSay(t('rcChoose'));
    try {
      await rcDb('delete', 'swap:' + g);
      swSay(t('rcRemoved'));
    } catch (e) {
      swSay(t('rcFail') + e.message);
    }
  }
  function smmDownload(name, data, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([data], { type }));
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  async function swDownload() {
    if (!RCS.swap) return swSay(t('rcChoose'));
    let bytes = null;
    try {
      bytes = await rcDb('get', 'orig:' + RCS.swap);
    } catch (e) {}
    if (!bytes) return swSay(t('rcNoOrig'));
    smmDownload(RCS.swap + '.glb', bytes, 'model/gltf-binary');
  }
  // Malla para la vista previa: tu modelo si lo cambiaste; si no, el original del juego
  async function swMeshFor(g) {
    if (!stkApi || !stkApi.meshOf) return null;
    try {
      let bytes = rcDb ? (await rcDb('get', 'swap:' + g)) || (await rcDb('get', 'orig:' + g)) : null;
      if (!bytes && /^\w+$/.test(g)) {
        const res = await fetch('/' + (g.startsWith('gun_') ? 'models/' : 'items/') + g + '.glb');
        if (res.ok) bytes = await res.arrayBuffer();
      }
      const r = bytes && stkApi.meshOf(new Uint8Array(bytes));
      if (r) return r.mesh;
    } catch (e) {
      log('vista previa de modelo', e);
    }
    return STK.meshes.get(g) || null;
  }
  const swapWin = createModuleWindow('swap', 'modSwap', (body) => {
    const es = settings.lang === 'es',
      sp = nxSplit(body),
      g = RCS.swap;
    const P3 = smmPrev('swap', 640, 480),
      info = el('div', 'sw-note');
    sp.left.appendChild(el('div', 'sw-label', t('prev3d')));
    if (P3.pv.ok) {
      const view = el('div', 'nx-view');
      view.appendChild(P3.canvas);
      view.addEventListener('wheel', (e) => e.stopPropagation(), true); // solo se gira, sin zoom
      sp.left.appendChild(view);
      const my = ++P3.tok;
      if (!g) {
        P3.pv.setScene([]);
        info.textContent = t('rcChoose');
      } else
        swMeshFor(g).then((mesh) => {
          if (my !== P3.tok) return;
          P3.pv.setScene(mesh ? [{ mesh }] : [], true);
          info.textContent = mesh ? rcNames[g] || g : t('prevNoGun');
        });
      sp.left.appendChild(el('div', 'sw-note', es ? 'Arrastra para girar.' : 'Drag to rotate.'));
    } else info.textContent = t('stkNo3d');
    sp.left.appendChild(info);
    rcButtons(sp.left, [
      [t('rcApply'), rcReload],
      [t('rcReset'), () => swRemove(RCS.swap)],
    ]);
    if (RCS.msg) sp.left.appendChild(el('div', 'sw-note', RCS.msg));
    sp.left.appendChild(el('div', 'sw-note', t('swNote')));
    nxSec(sp.right, 'sw-item', es ? 'Objeto' : 'Item', (b) => {
      b.appendChild(
        el(
          'div',
          'sw-note',
          es
            ? 'Haz clic en un objeto del inventario para elegirlo.'
            : 'Click an item in the inventory to pick it.',
        ),
      );
      const sel = el('select', 'sw-input');
      sel.appendChild(sndOption(t('rcPickItem'), ''));
      [...RCS.all].sort().forEach((x) => sel.appendChild(sndOption(rcNames[x] || x, x)));
      sel.value = g;
      sel.onchange = () => {
        RCS.swap = sel.value;
        RCS.msg = '';
        sel.blur();
        swapWin.render();
      };
      b.appendChild(sel);
      rcButtons(b, [
        [t('rcUpload'), swChooseFile],
        [t('rcDownload'), swDownload],
      ]);
    });
    if (RCS.swaps.length)
      nxSec(sp.right, 'sw-act', t('swActive'), (b) => {
        RCS.swaps.forEach((x) => {
          const row = el('div', 'sw-row');
          row.appendChild(el('span', 'sw-snd', rcNames[x] || x));
          row.onclick = () => {
            RCS.swap = x;
            RCS.msg = '';
            swapWin.render();
          };
          b.appendChild(row);
        });
      });
  });
  RCS.redraw = () => {
    const a = document.activeElement;
    if (a && (a.tagName === 'SELECT' || (a.tagName === 'INPUT' && a.type === 'color'))) return;
    recolorWin.render();
    swapWin.render();
  };
  registerModule({
    id: 'recolor',
    category: { id: 'inv', order: 3, label: () => t('catInv') },
    name: () => t('modRecolor'),
    isOpen: () => recolorWin.isOpen(),
    toggle: () => recolorWin.toggle(),
  });
  registerModule({
    id: 'swap',
    category: { id: 'inv', order: 3, label: () => t('catInv') },
    name: () => t('modSwap'),
    isOpen: () => swapWin.isOpen(),
    toggle: () => {
      swapWin.toggle();
      swRefresh();
    },
  });
  // ── Presets: recolor + sombreros + modelos ──
  const PR_KEY = 'smmPresets_v1';
  const PR = { name: '', msg: '', list: [] };
  try {
    const l = JSON.parse(localStorage.getItem(PR_KEY) || '[]');
    if (Array.isArray(l)) PR.list = l.filter((p) => p && p.id && p.name);
  } catch (e) {}
  const prStore = () => localStorage.setItem(PR_KEY, JSON.stringify(PR.list));
  async function prSave() {
    try {
      const swaps = {};
      for (const k of await rcKeys()) if (k.startsWith('swap:')) swaps[k.slice(5)] = await rcDb('get', k);
      const id = Date.now().toString(36);
      await rcDb('put', 'preset:' + id, swaps);
      PR.list.push({
        id,
        name: PR.name.trim().slice(0, 30) || 'Preset ' + (PR.list.length + 1),
        rc: { on: RC.on, map: JSON.parse(JSON.stringify(RC.map)) },
        hc: hcLoad(),
      });
      prStore();
      PR.name = '';
      PR.msg = '';
    } catch (e) {
      PR.msg = t('rcFail') + e.message;
    }
    presetWin.render();
  }
  async function prApply(p) {
    try {
      const swaps = (await rcDb('get', 'preset:' + p.id)) || {};
      for (const k of await rcKeys()) if (k.startsWith('swap:')) await rcDb('delete', k);
      for (const g of Object.keys(swaps)) await rcDb('put', 'swap:' + g, swaps[g]);
      RC.on = !!p.rc.on;
      RC.map = p.rc.map || {};
      hcSave(p.hc);
      rcReload();
    } catch (e) {
      PR.msg = t('rcFail') + e.message;
      presetWin.render();
    }
  }
  async function prDelete(id) {
    PR.list = PR.list.filter((p) => p.id !== id);
    prStore();
    try {
      await rcDb('delete', 'preset:' + id);
    } catch (e) {}
    presetWin.render();
  }
  const presetWin = createModuleWindow('presets', 'modPresets', (body) => {
    const box = el('div', 'sw-box'),
      inp = el('input', 'sw-input');
    inp.type = 'text';
    inp.maxLength = 30;
    inp.placeholder = t('prName');
    inp.value = PR.name;
    inp.oninput = () => {
      PR.name = inp.value;
    };
    box.appendChild(inp);
    body.appendChild(box);
    rcButtons(body, [[t('prSave'), prSave]]);
    if (!PR.list.length) body.appendChild(el('div', 'sw-note', t('prNone')));
    PR.list.forEach((p) => {
      const row = el('div', 'sw-row static');
      row.appendChild(el('span', 'sw-snd', p.name));
      const use = el('button', 'sw-btn', t('prUse'));
      use.onclick = () => prApply(p);
      row.appendChild(use);
      const x = el('button', 'sw-x2', '✕');
      x.onclick = () => prDelete(p.id);
      row.appendChild(x);
      body.appendChild(row);
    });
    if (PR.msg) body.appendChild(el('div', 'sw-err', PR.msg));
    body.appendChild(el('div', 'sw-note', t('prNote')));
  });
  // ── Copia de seguridad de toda la configuración ──
  const BK_LS = [
    'smm_rcnames_v1',
    LG_KEY,
    SETTINGS_KEY,
    HISTORY_KEY,
    'ss_game_history_thumbs_v1',
    'smm_stampswap_v1',
    'hatcombo_v2',
    'hatcombo_names',
    RC_KEY,
    HM_KEY,
    'smmSetX_v1',
    'smmEmoteX_v1',
    'smmThemeX_v1',
    'smmGenX_v1',
    'smm_info_v1',
    PR_KEY,
    STK_KEY,
    'smmSkinCombos_v1',
  ];
  const BK = { msg: '' };
  function bkPack(v) {
    const kind = Object.prototype.toString.call(v).slice(8, -1);
    if (kind === 'ArrayBuffer') return { $ab: thB64(v) };
    if (kind === 'Uint8Array') return { $u8: thB64(v) };
    if (Array.isArray(v)) return v.map(bkPack);
    if (v && typeof v === 'object') {
      const o = {};
      Object.keys(v).forEach((k) => {
        o[k] = bkPack(v[k]);
      });
      return o;
    }
    return v;
  }
  function bkUnpack(v) {
    if (Array.isArray(v)) return v.map(bkUnpack);
    if (!v || typeof v !== 'object') return v;
    const s = v.$ab !== undefined ? v.$ab : v.$u8;
    if (typeof s === 'string') {
      const u = Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
      return v.$ab !== undefined ? u.buffer : u;
    }
    const o = {};
    Object.keys(v).forEach((k) => {
      o[k] = bkUnpack(v[k]);
    });
    return o;
  }
  async function bkExport() {
    try {
      const out = { app: 'shell-mod-menu', v: 1, ls: {}, files: {}, models: {} };
      BK_LS.forEach((k) => {
        const v = localStorage.getItem(k);
        if (v !== null) out.ls[k] = v;
      });
      const db = await idbOpen();
      const keys = await new Promise((res, rej) => {
        const rq = db.transaction('files').objectStore('files').getAllKeys();
        rq.onsuccess = () => res(rq.result);
        rq.onerror = () => rej(rq.error);
      });
      for (const k of keys) out.files[k] = bkPack(await idbGet(k));
      for (const k of await rcKeys())
        if (k.startsWith('swap:') || k.startsWith('preset:')) out.models[k] = bkPack(await rcDb('get', k));
      smmDownload('shell-mod-menu-config.json', JSON.stringify(out), 'application/json');
      BK.msg = '';
    } catch (e) {
      BK.msg = t('bkFail');
      log('copia', e);
    }
    renderMenu();
  }
  async function bkImport(file) {
    try {
      let d = null;
      try {
        d = JSON.parse(await file.text());
      } catch (e) {}
      if (!d || d.app !== 'shell-mod-menu' || !d.ls) {
        BK.msg = t('bkBad');
        renderMenu();
        return;
      }
      for (const k of Object.keys(d.files || {})) {
        const v = bkUnpack(d.files[k]);
        if (k === 'theme-raw' && (!v || typeof v.css !== 'string' || TH_BADCSS.test(v.css))) continue;
        await idbPut(k, v);
      }
      for (const k of Object.keys(d.models || {}))
        if (k.startsWith('swap:') || k.startsWith('preset:')) await rcDb('put', k, bkUnpack(d.models[k]));
      BK_LS.forEach((k) => {
        if (typeof d.ls[k] === 'string') localStorage.setItem(k, d.ls[k]);
      });
      W.location.reload();
    } catch (e) {
      BK.msg = t('bkFail');
      log('copia', e);
      renderMenu();
    }
  }
  function bkRender() {
    menuBody.appendChild(el('div', 'sw-sec', t('bkTitle')));
    rcButtons(menuBody, [
      [t('bkSave'), bkExport],
      [
        t('bkLoad'),
        () => {
          const f = el('input');
          f.type = 'file';
          f.accept = '.json';
          f.onchange = () => {
            if (f.files[0]) bkImport(f.files[0]);
          };
          f.click();
        },
      ],
    ]);
    if (BK.msg) menuBody.appendChild(el('div', 'sw-err', BK.msg));
    menuBody.appendChild(el('div', 'sw-note', t('bkNote')));
  }
  Object.assign(I18N.es, {
    modNames: 'Colores de nombres',
    nmOn: 'Activar colores en la lista de jugadores',
    nmSilver: 'Jugadores normales: plateado',
    nmGold: 'Jugadores VIP (insignia de huevo): dorado',
    nmShine: 'Brillo que baja de arriba a abajo',
    nmMe: 'Usar mi propio color en mi nombre',
    nmMeTitle: 'Mi nombre (RGB)',
    nmPreview: 'Vista previa',
    nmAdv: 'Avanzado',
    nmSelRow: 'Selector de la fila del jugador',
    nmSelName: 'Selector del nombre',
    nmSelVip: 'Selector de la insignia VIP',
    nmSelMe: 'Selector de mi fila',
    nmReset: 'Restablecer selectores',
    nmStatNames: 'nombres',
    nmStatVip: 'VIP',
    nmStatMe: 'mío',
    nmDump: 'Ver estructura de una fila',
    nmNote:
      'Si algo no se colorea, abre «Avanzado», pulsa «Ver estructura» y ajusta los selectores. Tu nombre se reconoce por el selector o porque coincide con el campo de nombre del menú.',
  });
  Object.assign(I18N.en, {
    modNames: 'Name colors',
    nmOn: 'Enable colors in the player list',
    nmSilver: 'Normal players: silver',
    nmGold: 'VIP players (egg badge): gold',
    nmShine: 'Shine sweeping from top to bottom',
    nmMe: 'Use my own color on my name',
    nmMeTitle: 'My name (RGB)',
    nmPreview: 'Preview',
    nmAdv: 'Advanced',
    nmSelRow: 'Player row selector',
    nmSelName: 'Name selector',
    nmSelVip: 'VIP badge selector',
    nmSelMe: 'My row selector',
    nmReset: 'Reset selectors',
    nmStatNames: 'names',
    nmStatVip: 'VIP',
    nmStatMe: 'me',
    nmDump: 'Show a row’s structure',
    nmNote:
      'If something isn’t colored, open “Advanced”, press “Show structure” and adjust the selectors. Your name is recognised by the selector or by matching the name field in the menu.',
  });
  const NMS = { stats: { names: 0, vip: 0, me: 0 } };
  const NMS_CLASSES = ['smm-nm', 'smm-nm-silver', 'smm-nm-gold', 'smm-nm-me', 'smm-shine'];
  const nmsStyle = document.createElement('style');
  nmsStyle.textContent = ` .smm-nm { -webkit-text-fill-color:transparent !important; color:transparent !important; text-shadow:none !important; -webkit-background-clip:text !important; background-clip:text !important; background-repeat:no-repeat !important; background-image:linear-gradient(var(--smm-b), var(--smm-b)) !important; filter:drop-shadow(0 1px 1px rgba(0,0,0,.55)); } .smm-nm.smm-shine { background-image:linear-gradient(180deg, var(--smm-b) 0%, var(--smm-b) 38%, var(--smm-h) 50%, var(--smm-b) 62%, var(--smm-b) 100%) !important; background-size:100% 300% !important; animation:smm-nm-sweep 2.6s linear infinite; } .smm-nm-silver { --smm-b:#9aa3ae; --smm-h:#ffffff; } .smm-nm-gold { --smm-b:#d79a14; --smm-h:#fff3b0; } .smm-nm-me { --smm-b:var(--smm-meb, #50c8ff); --smm-h:var(--smm-meh, #ffffff); } @keyframes smm-nm-sweep { from { background-position:0 100%; } to { background-position:0 0%; } } .smm-win .sw-prev { padding:8px 12px; font:700 18px 'Segoe UI',Arial,sans-serif; border-bottom:1px solid #1e1e1e; } `;
  (document.head || document.documentElement).appendChild(nmsStyle);
  const nmsMix = (c, k) => Math.round(c + (255 - c) * k);
  function nmsApplyVars() {
    const c = settings.names.rgb,
      rs = document.documentElement.style;
    rs.setProperty('--smm-meb', 'rgb(' + c.r + ',' + c.g + ',' + c.b + ')');
    rs.setProperty(
      '--smm-meh',
      'rgb(' + nmsMix(c.r, 0.7) + ',' + nmsMix(c.g, 0.7) + ',' + nmsMix(c.b, 0.7) + ')',
    );
  }
  const nmsHex = () =>
    '#' + ['r', 'g', 'b'].map((k) => settings.names.rgb[k].toString(16).padStart(2, '0')).join('');
  function nmsOwnName() {
    try {
      const inp = Array.from(document.querySelectorAll('input[type=text], input:not([type])')).find(
        isNameField,
      );
      return inp ? decodeEntities(inp.value).trim() : '';
    } catch (e) {
      return '';
    }
  }
  const nmsQuery = (sel) => {
    try {
      return Array.from(document.querySelectorAll(sel));
    } catch (e) {
      return [];
    }
  };
  const nmsRowOf = (n) => {
    try {
      return n.closest(settings.names.rowSel);
    } catch (e) {
      return null;
    }
  };
  function nmsWrapper(n, create) {
    for (const c of n.children) {
      if (c.classList.contains('smm-nm-t')) return c;
    }
    if (!create) return null;
    const texts = Array.from(n.childNodes).filter((x) => x.nodeType === 3 && x.nodeValue.trim() !== '');
    if (!texts.length) return null;
    const w = document.createElement('span');
    w.className = 'smm-nm-t';
    n.insertBefore(w, texts[0]);
    texts.forEach((x) => w.appendChild(x));
    return w;
  }
  function nmsUnwrap(n) {
    const w = nmsWrapper(n, false);
    if (!w) return;
    while (w.firstChild) n.insertBefore(w.firstChild, w);
    w.remove();
  }
  function nmsSweep() {
    const o = settings.names;
    nmsApplyVars();
    const myName = o.on && o.me ? nmsOwnName() : '';
    let nNames = 0,
      nVip = 0,
      nMe = 0;
    nmsQuery(o.nameSel).forEach((n) => {
      if (n.closest('#smm, .smm-win, #cwt-win, #cwt-corner')) return;
      if (n.classList.contains('smm-nm')) NMS_CLASSES.forEach((c) => n.classList.remove(c));
      nNames++;
      const row = nmsRowOf(n) || (n.parentElement && n.parentElement.parentElement) || n.parentElement;
      let vip = false;
      try {
        vip =
          !!row &&
          (row.matches(o.vipSel) ||
            Array.from(row.querySelectorAll(o.vipSel)).some((e) => !n.contains(e) && visibleEl(e)));
      } catch (e) {}
      let me = false;
      try {
        me = !!n.closest(o.meSel);
      } catch (e) {}
      if (!me && myName) me = decodeEntities((n.textContent || '').trim()) === myName;
      if (vip) nVip++;
      if (me) nMe++;
      let cls = '';
      if (o.on) {
        if (me && o.me) cls = 'smm-nm smm-nm-me';
        else if (vip) cls = o.gold ? 'smm-nm smm-nm-gold' : '';
        else cls = o.silver ? 'smm-nm smm-nm-silver' : '';
        if (cls && o.shine) cls += ' smm-shine';
      }
      if (!cls) {
        nmsUnwrap(n);
        return;
      }
      const w = nmsWrapper(n, true);
      if (!w) return;
      if (w.__smmNm === cls && w.classList.contains('smm-nm')) return;
      NMS_CLASSES.forEach((c) => w.classList.remove(c));
      cls.split(' ').forEach((c) => w.classList.add(c));
      w.__smmNm = cls;
    });
    NMS.stats = { names: nNames, vip: nVip, me: nMe };
  }
  setInterval(() => {
    try {
      if (!idle()) nmsSweep();
    } catch (e) {
      log('nombres', e);
    }
  }, 250);
  let nmsStatEl = null;
  setInterval(() => {
    if (!nmsStatEl || !namesWin.isOpen()) return;
    const s = NMS.stats;
    nmsStatEl.textContent =
      t('nmStatNames') +
      ': ' +
      s.names +
      ' · ' +
      t('nmStatVip') +
      ': ' +
      s.vip +
      ' · ' +
      t('nmStatMe') +
      ': ' +
      s.me;
  }, 500);
  const namesWin = createModuleWindow('names', 'modNames', (body, A) => {
    const REAL = body;
    if (A) body = document.createElement('div');
    const o = settings.names;
    const toggleRow = (label, key) => {
      const row = el('div', 'sw-row');
      row.appendChild(el('span', '', label));
      row.appendChild(el('div', 'sw-check' + (o[key] ? ' on' : '')));
      row.onclick = () => {
        o[key] = !o[key];
        saveSettings();
        nmsSweep();
        namesWin.render();
      };
      return row;
    };
    body.appendChild(toggleRow(t('nmOn'), 'on'));
    body.appendChild(toggleRow(t('nmSilver'), 'silver'));
    body.appendChild(toggleRow(t('nmGold'), 'gold'));
    body.appendChild(toggleRow(t('nmShine'), 'shine'));
    body.appendChild(el('div', 'sw-sec', t('nmMeTitle')));
    body.appendChild(toggleRow(t('nmMe'), 'me'));
    const prev = el(
      'div',
      'sw-prev smm-nm smm-nm-me' + (o.shine ? ' smm-shine' : ''),
      'Egg ' + t('nmPreview'),
    );
    prev.style.display = 'block';
    body.appendChild(prev);
    const hexLbl = el('b', '', nmsHex());
    [
      ['r', 'R'],
      ['g', 'G'],
      ['b', 'B'],
    ].forEach(([k, label]) => {
      const range = el('div', 'sw-range');
      const head = el('div', 'sw-range-head');
      head.appendChild(el('span', '', label));
      const val = el('b', '', String(o.rgb[k]));
      head.appendChild(val);
      const input = el('input');
      input.type = 'range';
      input.min = '0';
      input.max = '255';
      input.step = '1';
      input.value = String(o.rgb[k]);
      input.oninput = () => {
        o.rgb[k] = parseInt(input.value, 10);
        val.textContent = String(o.rgb[k]);
        hexLbl.textContent = nmsHex();
        nmsApplyVars();
      };
      input.onchange = () => saveSettings();
      range.appendChild(head);
      range.appendChild(input);
      body.appendChild(range);
    });
    const hexRow = el('div', 'sw-row static');
    hexRow.appendChild(el('span', '', 'HEX'));
    hexRow.appendChild(hexLbl);
    body.appendChild(hexRow);
    const advHead = el('div', 'sw-sec sw-click', (o.adv ? '▾ ' : '▸ ') + t('nmAdv'));
    advHead.onclick = () => {
      o.adv = !o.adv;
      saveSettings();
      namesWin.render();
    };
    if (A) {
      body = REAL;
      const box = el('div', 'sw-box');
      nmsStatEl = el('div', 'sw-note');
      nmsStatEl.style.padding = '0 0 6px';
      box.appendChild(nmsStatEl);
      [
        ['rowSel', 'nmSelRow'],
        ['nameSel', 'nmSelName'],
        ['vipSel', 'nmSelVip'],
        ['meSel', 'nmSelMe'],
      ].forEach(([key, label]) => {
        box.appendChild(el('div', 'sw-label', t(label)));
        const inp = el('input', 'sw-input');
        inp.type = 'text';
        inp.spellcheck = false;
        inp.style.cssText = 'font-size:11px;margin-bottom:6px';
        inp.value = o[key];
        inp.onchange = () => {
          const v = inp.value.trim() || defaultNames()[key];
          try {
            document.querySelector(v);
          } catch (e) {
            inp.style.borderColor = '#ff4040';
            return;
          }
          inp.style.borderColor = '';
          o[key] = v;
          saveSettings();
          nmsSweep();
        };
        box.appendChild(inp);
      });
      const btns = el('div', 'sw-btns');
      const reset = el('button', 'sw-btn', t('nmReset'));
      reset.onclick = () => {
        const d = defaultNames();
        ['rowSel', 'nameSel', 'vipSel', 'meSel'].forEach((k) => {
          o[k] = d[k];
        });
        saveSettings();
        namesWin.render();
      };
      const dump = el('button', 'sw-btn', t('nmDump'));
      const ta = el('textarea', 'sw-input');
      ta.rows = 7;
      ta.readOnly = true;
      ta.style.cssText = 'display:none;font:10px Consolas,monospace;margin-top:6px;resize:vertical';
      dump.onclick = () => {
        const rows = nmsQuery(o.nameSel).map(
          (n) => nmsRowOf(n) || (n.parentElement && n.parentElement.parentElement) || n,
        );
        const pick = [rows[0], rows[1], rows[rows.length - 1]].filter((r, i, a) => r && a.indexOf(r) === i);
        ta.value = pick.length
          ? pick.map((r) => r.outerHTML.slice(0, 1500)).join('\n\n--- fila ---\n')
          : '(0)';
        ta.style.display = 'block';
      };
      btns.appendChild(reset);
      btns.appendChild(dump);
      box.appendChild(btns);
      box.appendChild(ta);
      body.appendChild(box);
    }
    if (A) return;
    body.appendChild(el('div', 'sw-note', t('nmNote')));
  });
  registerModule({
    id: 'names',
    category: { id: 'color', order: 1, label: () => t('catColor') },
    name: () => t('modNames'),
    isOpen: () => namesWin.isOpen(),
    toggle: () => namesWin.toggle(),
  });
  Object.assign(I18N.es, {
    diagBtn: 'Diagnóstico',
    diagCopy: 'Copiar',
    diagCopied: '¡Copiado!',
    modMiss: 'Inventario de faltantes',
    mmBtnOn: 'Mostrar el botón «Faltantes» en el inventario',
    mmExitNow: 'Salir y volver a mi equipamiento',
    mmBtnTitle: 'Faltantes: skins que no tienes (solo visual; al salir se restaura tu equipamiento)',
    mmDiag: 'Diagnóstico',
    mmBridge: 'Parche',
    mmInv: 'Inventario real',
    mmLoad: 'Equipamiento',
    mmMode: 'Modo',
    mmYes: 'sí',
    mmNo: 'no',
    mmOn: 'activo',
    mmOff: 'apagado',
    mmApplied: 'aplicado',
    mmNotApplied: 'no aplicó',
    mmNotInstalled: 'no instalado',
    mmTBridge:
      'El parche del juego no se aplicó. Desactiva «Skin Hacks» (y el puente viejo) y recarga la página.',
    mmTInv: 'Aún no se leyó tu inventario real. Cambia de pestaña en el inventario y vuelve a intentarlo.',
    mmTEntered: 'Modo faltantes activo: guardé tu equipamiento y lo restauro al salir.',
    mmTNoSave: 'No pude guardar tu equipamiento actual, así que no entro al modo faltantes.',
    mmTRestoreFail:
      'No pude restaurar todo tu equipamiento. Abre «Inventario de faltantes» → diagnóstico para ver el registro.',
    mmTLeft: (n) => (n ? 'Equipamiento restaurado (' + n + ' cambio(s)).' : 'Saliste del modo faltantes.'),
    mmTNoLoadout: 'No encontré tu equipamiento; revisa que no quede puesta ninguna skin que no tienes.',
    mmNote:
      'Solo visual: los demás jugadores no ven estas skins. Desactiva «Skin Hacks» y el script puente antiguo: este script ya incluye el parche y solo desbloquea mientras estás en el modo faltantes.',
  });
  Object.assign(I18N.en, {
    diagBtn: 'Diagnostics',
    diagCopy: 'Copy',
    diagCopied: 'Copied!',
    modMiss: 'Missing items inventory',
    mmBtnOn: 'Show the “Missing” button in the inventory',
    mmExitNow: 'Leave and go back to my loadout',
    mmBtnTitle: 'Missing: skins you don’t own (visual only; your loadout is restored on exit)',
    mmDiag: 'Diagnostics',
    mmBridge: 'Patch',
    mmInv: 'Real inventory',
    mmLoad: 'Loadout',
    mmMode: 'Mode',
    mmYes: 'yes',
    mmNo: 'no',
    mmOn: 'on',
    mmOff: 'off',
    mmApplied: 'applied',
    mmNotApplied: 'not applied',
    mmNotInstalled: 'not installed',
    mmTBridge:
      'The game patch wasn’t applied. Turn off “Skin Hacks” (and the old bridge) and reload the page.',
    mmTInv: 'Your real inventory hasn’t been read yet. Switch tabs in the inventory and try again.',
    mmTEntered: 'Missing mode on: I saved your loadout and will restore it when you leave.',
    mmTNoSave: 'I couldn’t save your current loadout, so I’m not entering missing mode.',
    mmTRestoreFail:
      'I couldn’t restore your whole loadout. Open “Missing items inventory” → diagnostics to see the log.',
    mmTLeft: (n) => (n ? 'Loadout restored (' + n + ' change(s)).' : 'Left missing mode.'),
    mmTNoLoadout: 'I couldn’t find your loadout; make sure no skin you don’t own stays equipped.',
    mmNote:
      'Visual only: other players can’t see these skins. Turn off “Skin Hacks” and the old bridge script: this script already includes the patch and only unlocks while you are in missing mode.',
  });
  const MM = {
    on: false,
    snap: null,
    hid: 0,
    toastEl: null,
    toastT: 0,
    names: { n: -1, set: new Set() },
    loadout: null,
    diagEl: null,
  };
  const mmStyle = document.createElement('style');
  mmStyle.textContent = ` #equip_panel_right .smm-miss-btn { background-image:none !important; position:relative; cursor:pointer; } #equip_panel_right .smm-miss-btn::before { display:none !important; } #equip_panel_right .smm-miss-btn::after { content:'🔓'; position:absolute; left:0; top:0; right:0; bottom:0; display:flex; align-items:center; justify-content:center; font-size:22px; line-height:1; } #equip_panel_right .smm-miss-btn.on { outline:3px solid #ffc928; outline-offset:-3px; filter:brightness(1.15); } #equip_panel_right .smm-miss-hide { display:none !important; } #equip_panel_right.smm-miss-mode .equip-title::before { content:'🔓 '; } #smm-toast { position:fixed; left:50%; bottom:40px; transform:translateX(-50%); z-index:2147483647; display:none; max-width:420px; padding:8px 16px; background:rgba(27,27,27,.95); color:#fff; border-left:4px solid #ffc928; font:600 13px 'Segoe UI',Arial,sans-serif; border-radius:8px; box-shadow:0 6px 18px rgba(0,0,0,.45); pointer-events:none; } `;
  (document.head || document.documentElement).appendChild(mmStyle);
  function mmToast(msg) {
    if (!document.body) return;
    if (!MM.toastEl) {
      MM.toastEl = el('div');
      MM.toastEl.id = 'smm-toast';
      document.body.appendChild(MM.toastEl);
    }
    MM.toastEl.textContent = msg;
    MM.toastEl.style.display = 'block';
    clearTimeout(MM.toastT);
    MM.toastT = setTimeout(() => {
      MM.toastEl.style.display = 'none';
    }, 3800);
  }
  function mmOwned() {
    const inv = W.__smmInv;
    if (!inv || typeof inv !== 'object') return null;
    const ids = new Set();
    (Array.isArray(inv) ? inv : Object.values(inv)).forEach((x) => {
      if (x && typeof x === 'object' && typeof x.id === 'number') ids.add(x.id);
      else if (typeof x === 'number') ids.add(x);
    });
    return ids.size ? ids : null;
  }
  const mmItem = (id) => {
    try {
      return W.extern.catalog.findItemById(id) || null;
    } catch (e) {
      return null;
    }
  };
  const mmTypeOf = (it) => (it ? (it.item_type_id ?? it.itemTypeId ?? it.type ?? null) : null);
  const mmClassOf = (it) =>
    it ? (it.exclusive_for_class ?? it.exclusiveForClass ?? it.classIdx ?? null) : null;
  function mmOwnedNames() {
    const ids = mmOwned();
    if (!ids) return null;
    if (MM.names.n !== ids.size) {
      const set = new Set();
      ids.forEach((id) => {
        const it = mmItem(id);
        const n = it && (it.name || it.item_name || it.itemName || it.title);
        if (n) set.add(norm(n));
      });
      MM.names = { n: ids.size, set };
    }
    return MM.names.set;
  }
  function mmAcc() {
    try {
      return W.extern && W.extern.account;
    } catch (e) {
      return null;
    }
  }
  function mmLoadout() {
    const a = mmAcc();
    try {
      if (a && typeof a.generateLoadoutObject === 'function') {
        const o = a.generateLoadoutObject();
        if (o && typeof o === 'object' && ('hatId' in o || 'primaryId' in o)) return o;
      }
    } catch (e) {
      log('equipamiento', e);
    }
    return null;
  }
  function mmSnapshot() {
    const L = mmLoadout();
    if (!L) return null;
    try {
      return JSON.parse(
        JSON.stringify({
          hatId: L.hatId,
          stampId: L.stampId,
          grenadeId: L.grenadeId,
          meleeId: L.meleeId,
          primaryId: L.primaryId,
          secondaryId: L.secondaryId,
        }),
      );
    } catch (e) {
      return null;
    }
  }
  function mmDefault(kind, cur, owned) {
    if (kind === 'hatId' || kind === 'stampId') return null;
    const it = mmItem(cur);
    if (!it) return cur;
    const ty = mmTypeOf(it),
      cl = mmClassOf(it);
    let best = null;
    owned.forEach((id) => {
      const o = mmItem(id);
      if (!o || mmTypeOf(o) !== ty || mmClassOf(o) !== cl) return;
      if (best === null || id < best) best = id;
    });
    return best === null ? cur : best;
  }
  function mmPlan(L, owned) {
    const snap = MM.snap || {},
      plan = [];
    const bad = (id) => typeof id === 'number' && id > 0 && !owned.has(id);
    // lo guardado al entrar manda; solo si falta ese dato se quita lo que no tienes
    const want = (k, cur, old) => (old !== undefined ? old : bad(cur) ? mmDefault(k, cur, owned) : cur);
    ['hatId', 'stampId', 'grenadeId', 'meleeId'].forEach((k) => {
      const to = want(k, L[k], snap[k]);
      if (to !== L[k]) plan.push({ kind: k, idx: -1, cur: L[k], to });
    });
    ['primaryId', 'secondaryId'].forEach((k) => {
      if (!Array.isArray(L[k])) return;
      L[k].forEach((v, i) => {
        const to = want(k, v, snap[k] && snap[k][i]);
        if (to !== v) plan.push({ kind: k, idx: i, cur: v, to });
      });
    });
    return plan;
  }
  function mmRestore() {
    const a = mmAcc(),
      L = mmLoadout(),
      owned = mmOwned();
    if (!a || !L || !owned) return -1;
    const plan = mmPlan(L, owned).filter((p) => p.to !== p.cur);
    if (!plan.length) return 0;
    plan.forEach((p) => {
      if (p.idx >= 0) L[p.kind][p.idx] = p.to;
      else L[p.kind] = p.to;
    });
    try {
      if (typeof a.applyLoadoutObject === 'function') a.applyLoadoutObject(L);
    } catch (e) {
      log('applyLoadoutObject', e);
    }
    const L2 = mmLoadout();
    if (L2 && mmPlan(L2, owned).length) {
      const direct = {
        hatId: 'hatItem',
        stampId: 'stampItem',
        grenadeId: 'grenadeItem',
        meleeId: 'meleeItem',
      };
      plan.forEach((p) => {
        if (direct[p.kind]) {
          try {
            a[direct[p.kind]] = p.to == null ? null : mmItem(p.to);
          } catch (e) {}
        }
      });
    }
    return plan.length;
  }
  const mmSleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const MM_TAB = {
    hatId: 'hat',
    stampId: 'stamp',
    grenadeId: 'grenade',
    meleeId: 'melee',
    primaryId: 'primary',
    secondaryId: 'secondary',
  };
  async function mmClickItem(kind, id) {
    const panel = document.querySelector('#equip_panel_right');
    const it = mmItem(id);
    const nm = it && (it.name || it.item_name || it.itemName || it.title);
    const tab =
      panel && panel.querySelector('.ico_itemtype.type-selector-' + MM_TAB[kind] + ':not(.smm-miss-btn)');
    if (!tab || !nm) {
      MM.why = !nm
        ? 'sin nombre para el id ' + id
        : panel
          ? 'sin pestaña ' + MM_TAB[kind]
          : 'sin panel de inventario';
      return false;
    }
    tab.click();
    await mmSleep(170);
    const key = norm(nm);
    const hs = Array.from(panel.querySelectorAll('#equip_grid .tool-tip h4'));
    for (const h of hs) {
      if (norm(h.textContent) !== key) continue;
      const g = h.closest('.grid-item') || (h.closest('.tool-tip') && h.closest('.tool-tip').parentElement);
      if (g) {
        g.click();
        await mmSleep(120);
        MM.why = '';
        return true;
      }
    }
    MM.why =
      'no está en la lista (' +
      hs.length +
      ' items; busco «' +
      nm +
      '»; ej: ' +
      hs
        .slice(0, 3)
        .map((h) => h.textContent.trim())
        .join(' | ') +
      ')';
    return false;
  }
  function mmRefresh() {
    const panel = document.querySelector('#equip_panel_right');
    if (!panel) return;
    const icons = Array.from(panel.querySelectorAll('.ico_itemtype:not(.smm-miss-btn)'));
    const cur = icons.find((x) => x.classList.contains('selected'));
    const other = icons.find((x) => x !== cur);
    if (!cur || !other) return;
    other.click();
    setTimeout(() => cur.click(), 40);
  }
  async function mmRefreshNow(startTab) {
    const panel = document.querySelector('#equip_panel_right');
    if (!panel) return;
    const icons = Array.from(panel.querySelectorAll('.ico_itemtype:not(.smm-miss-btn)'));
    const cur =
      startTab && startTab.isConnected
        ? startTab
        : icons.find((x) => x.classList.contains('selected')) || icons[0];
    const other = icons.find((x) => x !== cur);
    if (!cur || !other) return;
    other.click();
    await mmSleep(90);
    cur.click();
    await mmSleep(90);
    document.querySelectorAll('.smm-miss-hide').forEach((e) => e.classList.remove('smm-miss-hide'));
  }
  function mmEnter() {
    if (MM.on) return;
    if (!W.__smmBridge || !W.__smmBridge.patched) {
      mmToast(t('mmTBridge'));
      return;
    }
    if (!mmOwned()) {
      mmToast(t('mmTInv'));
      return;
    }
    const snap0 = mmSnapshot();
    if (!snap0) {
      mmToast(t('mmTNoSave'));
      return;
    }
    MM.snap = snap0;
    MM.on = true;
    MM.hid = 0;
    W.__smmOwnAll = true;
    requestAnimationFrame(mmWatch);
    LG.toasts && mmToast(t('mmTEntered'));
    mmRefresh();
    mmButtonState();
  }
  function mmFixUi() {
    try {
      const e = W.vueApp && W.vueApp.equip,
        a = mmAcc(),
        L = mmLoadout();
      if (!e || !a || !L) return 'sin datos';
      const cls = L.classIdx;
      const ids = [
        L.hatId,
        L.stampId,
        L.grenadeId,
        L.meleeId,
        Array.isArray(L.primaryId) ? L.primaryId[cls] : null,
        Array.isArray(L.secondaryId) ? L.secondaryId[cls] : null,
      ];
      const eq = ids.map((id) => (id == null ? null : mmItem(id))).filter(Boolean);
      const changed = [];
      ['selectedItem', 'posingHat', 'posingStamp', 'posingGrenade', 'posingMelee', 'posingWeapon'].forEach(
        (k) => {
          const cur = e[k];
          if (!cur || typeof cur !== 'object') return;
          const to = eq.find((x) => mmTypeOf(x) === mmTypeOf(cur));
          if (to && to.id !== cur.id) {
            e[k] = to;
            changed.push(k + ': ' + cur.id + ' → ' + to.id);
          }
        },
      );
      return changed.length ? changed.join(', ') : 'nada que cambiar';
    } catch (x) {
      return 'error ' + x;
    }
  }
  // Pide al juego que vuelva a dibujar el huevo: clic (como una persona) en el objeto que llevas equipado, dentro de la lista actual
  async function mmRepaintEgg() {
    try {
      const panel = document.querySelector('#equip_panel_right');
      if (!panel || !visibleEl(panel)) return 'inventario cerrado';
      const e = W.vueApp && W.vueApp.equip,
        L = mmLoadout();
      const sel = e && e.selectedItem;
      if (!sel || !L) return 'sin datos';
      const cls = L.classIdx;
      const ids = [
        L.hatId,
        L.stampId,
        L.grenadeId,
        L.meleeId,
        Array.isArray(L.primaryId) ? L.primaryId[cls] : null,
        Array.isArray(L.secondaryId) ? L.secondaryId[cls] : null,
      ];
      const to = ids
        .map((id) => (id == null ? null : mmItem(id)))
        .filter(Boolean)
        .find((x) => mmTypeOf(x) === mmTypeOf(sel));
      if (!to) return 'sin objeto equipado de ese tipo';
      const nm = to.name || to.item_name || to.itemName || to.title;
      if (!nm) return 'sin nombre';
      const key = norm(nm);
      for (const h of panel.querySelectorAll('#equip_grid .tool-tip h4')) {
        if (norm(h.textContent) !== key) continue;
        const g = h.closest('.grid-item') || (h.closest('.tool-tip') && h.closest('.tool-tip').parentElement);
        if (g) {
          g.click();
          await mmSleep(150);
          return 'clic en «' + nm + '» (' + to.id + ')';
        }
      }
      return '«' + nm + '» no está en la lista visible';
    } catch (x) {
      return 'error ' + x;
    }
  }
  function mmUiState() {
    try {
      const e = W.vueApp && W.vueApp.equip;
      if (!e) return 'sin vueApp.equip';
      const f = (v) => {
        try {
          if (v == null) return String(v);
          if (Array.isArray(v)) return '[' + v.map((x) => x && x.id).join(',') + ']';
          return v.id !== undefined ? v.id : JSON.stringify(v).slice(0, 60);
        } catch (x) {
          return '?';
        }
      };
      return [
        'selectedItem',
        'posingHat',
        'posingStamp',
        'posingWeapon',
        'posingGrenade',
        'posingMelee',
        'equippedPrimary',
        'equippedHat',
      ]
        .map((k) => k + '=' + f(e[k]))
        .join(' · ');
    } catch (x) {
      return 'error ' + x;
    }
  }
  // Cubre la ventana mientras se restaura, para que no se vea el salto de pantallas
  function mmShowVeil(text) {
    if (MM.veil || !document.body) return;
    const veil = document.createElement('div');
    veil.style.cssText =
      'position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:#0b1622';
    const box = document.createElement('div');
    box.style.cssText =
      'padding:24px 36px;border-radius:16px;background:#fff;color:#0b1622;font:700 22px sans-serif;text-align:center';
    box.textContent = text || (settings.lang === 'es' ? 'Restaurando inventario…' : 'Restoring inventory…');
    veil.appendChild(box);
    document.body.appendChild(veil);
    MM.veil = veil;
    MM.veilT = setTimeout(mmHideVeil, 8000);
  }
  function mmHideVeil() {
    clearTimeout(MM.veilT);
    if (MM.veil) MM.veil.remove();
    MM.veil = null;
  }
  // espera a que el aviso esté dibujado antes de tocar nada
  const mmPainted = () =>
    new Promise((r) => {
      requestAnimationFrame(() => requestAnimationFrame(r));
      setTimeout(r, 100);
    });
  async function mmExit(silent) {
    if (silent || !MM.on) return mmExitCore(silent);
    mmShowVeil();
    try {
      await mmPainted();
      await mmExitCore(silent);
    } finally {
      mmHideVeil();
    }
  }
  // Saliste del inventario sin usar el candado
  async function mmLeft() {
    if (!MM.on || MM.exiting || MM.leaving) return;
    MM.leaving = true;
    try {
      if (!smmInGame()) mmShowVeil();
      await mmPainted();
      await mmExitCore(true);
      if (smmInGame()) {
        MM.dirty = true; // se limpia al volver al menú
        mmHideVeil();
      } else await mmCleanView();
    } finally {
      MM.leaving = false;
    }
  }
  function mmWatch() {
    if (!MM.on) return;
    if (!MM.exiting && !MM.leaving && !mmPanelOpen()) {
      if (++MM.hid >= 2) mmLeft();
    } else MM.hid = 0;
    requestAnimationFrame(mmWatch);
  }
  // Botones que sacan del inventario: primero el aviso y la restauración (igual que el candado), después el clic
  const MM_LEAVE = [
    '#main-menu .home-menu-item button',
    '#main-menu .profile-menu-item button',
    '#main-menu .shop-menu-item button',
    '#main-menu .giftlinks-menu-item button',
    'button.btn-open-photo-booth',
    '.ss_paddingright:has(> .btn-open-photo-booth) > button',
    '#equip_panel_right .grid-item.morestuff',
  ];
  async function mmLeaveVia(sel, target) {
    const tab = document.querySelector('#equip_panel_right .ico_itemtype.selected:not(.smm-miss-btn)');
    const type = tab && [...tab.classList].find((c) => c.startsWith('type-selector-'));
    const label = target.textContent.trim();
    MM.leaving = true;
    mmShowVeil();
    try {
      await mmPainted();
      await mmExitCore(false);
      let again = target.isConnected && visibleEl(target) ? target : null;
      if (!again) {
        // el juego redibujó la pantalla: volver a la misma pestaña y buscar el botón
        const t2 = type && document.querySelector('#equip_panel_right .ico_itemtype.' + type);
        if (t2 && sel.includes('morestuff')) {
          t2.click();
          await mmSleep(170);
        }
        const all = [...document.querySelectorAll(sel)];
        again = all.find((x) => x.textContent.trim() === label) || all[0];
      }
      if (again) again.click();
      else if (sel.includes('morestuff')) document.querySelector('#main-menu .shop-menu-item button')?.click();
      await mmSleep(250);
    } catch (e) {
      log('faltantes', e);
    } finally {
      MM.leaving = false;
      mmHideVeil();
    }
  }
  window.addEventListener(
    'click',
    (ev) => {
      if (!MM.on || !ev.isTrusted || !(ev.target instanceof Element)) return;
      if (ev.target.closest('.smm-q')) return;
      const sel = MM_LEAVE.find((x) => ev.target.closest(x));
      if (!sel) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      if (!MM.leaving && !MM.exiting) mmLeaveVia(sel, ev.target.closest(sel));
    },
    true,
  );
  async function mmExitCore(silent) {
    if (!MM.on || MM.exiting) return;
    MM.exiting = true;
    const panel = document.querySelector('#equip_panel_right');
    document.querySelectorAll('.smm-miss-hide').forEach((e) => e.classList.remove('smm-miss-hide'));
    const startTab = panel && panel.querySelector('.ico_itemtype.selected:not(.smm-miss-btn)');
    const L = mmLoadout(),
      owned = mmOwned();
    const plan0 = L && owned ? mmPlan(L, owned) : null;
    const nBad = plan0 ? plan0.length : -1;
    MM.log = [
      'guardado al entrar: ' + JSON.stringify(MM.snap),
      'al salir: ' +
        JSON.stringify(
          L
            ? {
                hatId: L.hatId,
                stampId: L.stampId,
                grenadeId: L.grenadeId,
                meleeId: L.meleeId,
                primaryId: L.primaryId,
                secondaryId: L.secondaryId,
              }
            : null,
        ),
      'por restaurar: ' + (plan0 ? JSON.stringify(plan0) : '?'),
      'visual al salir: ' + mmUiState(),
    ];
    MM.on = false;
    W.__smmOwnAll = false;
    if (panel) panel.classList.remove('smm-miss-mode');
    // 1) devolver el equipamiento guardado en los datos de la cuenta
    const r = mmRestore();
    MM.log.push('restauración de datos: ' + r);
    // 2) applyLoadoutObject refresca la pantalla ANTES de colocar las armas, así que se vuelve a refrescar después
    if (r > 0) {
      const acc = mmAcc();
      try {
        if (acc && typeof acc.setClass === 'function') {
          acc.setClass(acc.classIdx);
          MM.log.push('setClass(' + acc.classIdx + '): ok');
        } else MM.log.push('setClass: no existe');
      } catch (e) {
        MM.log.push('setClass: error ' + e);
      }
      try {
        if (acc && typeof acc.syncToServer === 'function') {
          acc.syncToServer();
          MM.log.push('syncToServer: ok');
        }
      } catch (e) {
        MM.log.push('syncToServer: error ' + e);
      }
    }
    const L4 = mmLoadout();
    const left = L4 && owned ? mmPlan(L4, owned) : null;
    MM.log.push('quedan por restaurar: ' + (left ? left.length + ' ' + JSON.stringify(left) : '?'));
    MM.log.push('selección visual → ' + mmFixUi());
    MM.snap = null;
    MM.exiting = false;
    mmButtonState();
    await mmRefreshNow(startTab);
    MM.log.push('selección visual (2) → ' + mmFixUi());
    MM.log.push('visual al terminar: ' + mmUiState());
    if (!silent) MM.log.push('ida y vuelta: ' + (await mmRoundTrip()));
    if (nBad < 0) {
      if (!silent) mmToast(t('mmTNoLoadout'));
      return;
    }
    if (left && left.length) {
      mmToast(t('mmTRestoreFail'));
      return;
    }
    if (nBad || (!silent && LG.toasts)) mmToast(t('mmTLeft')(nBad));
  }
  // Se recuerda con qué botón abres el inventario, para poder volver a él después de pasar por el menú
  const mmPanelOpen = () => {
    const p = document.querySelector('#equip_panel_right');
    return !!p && visibleEl(p);
  };
  const mmPath = (node) => {
    const parts = [];
    for (let n = node; n && n !== document.body; n = n.parentElement) {
      if (n.id) {
        parts.unshift('#' + CSS.escape(n.id));
        return parts.join(' > ');
      }
      const same = [...n.parentElement.children].filter((x) => x.tagName === n.tagName);
      parts.unshift(n.tagName.toLowerCase() + ':nth-of-type(' + (same.indexOf(n) + 1) + ')');
    }
    return 'body > ' + parts.join(' > ');
  };
  document.addEventListener(
    'click',
    (ev) => {
      if (!ev.isTrusted || !(ev.target instanceof Element) || mmPanelOpen()) return;
      const path = mmPath(ev.target.closest('button, a, li, [class*="btn"], div') || ev.target);
      setTimeout(() => {
        if (mmPanelOpen()) MM.opener = path;
      }, 600);
    },
    true,
  );
  const mmWait = async (ready, max) => {
    for (let t0 = Date.now(); !ready() && Date.now() - t0 < max; ) await mmSleep(20);
  };
  // Menú principal y de vuelta al inventario: así el juego olvida lo previsualizado
  async function mmRoundTrip() {
    try {
      const v = W.vueApp;
      if (!mmPanelOpen()) return 'no hace falta';
      if (!v || typeof v.switchToHomeUi !== 'function') return 'sin switchToHomeUi';
      v.switchToHomeUi();
      await mmWait(() => !mmPanelOpen(), 350);
      await mmSleep(30);
      const btn = MM.opener && document.querySelector(MM.opener);
      if (btn) {
        btn.click();
        await mmWait(mmPanelOpen, 500);
        if (mmPanelOpen()) return 'ok (botón recordado)';
      }
      if (typeof v.openEquipSwitchTo === 'function') {
        v.openEquipSwitchTo();
        await mmWait(mmPanelOpen, 500);
        if (mmPanelOpen()) return 'ok (openEquipSwitchTo)';
      }
      return 'no se pudo volver al inventario · botón: ' + (MM.opener || 'ninguno');
    } catch (e) {
      return 'error ' + e;
    }
  }
  window.addEventListener('beforeunload', () => {
    if (MM.on) {
      W.__smmOwnAll = false;
      mmRestore();
    }
  });
  // Lo mismo que hace el candado con la pantalla: abrir el inventario tapado, repintar lo equipado y volver al menú principal
  async function mmCleanView() {
    MM.dirty = false;
    const v = W.vueApp;
    if (!v || MM.cleaning) return mmHideVeil();
    MM.cleaning = true;
    const wasOpen = mmPanelOpen();
    try {
      if (!wasOpen) {
        if (typeof v.switchToHomeUi !== 'function') return;
        mmShowVeil();
        await mmPainted();
        const btn = MM.opener && document.querySelector(MM.opener);
        if (btn) btn.click();
        await mmWait(mmPanelOpen, 500);
        if (!mmPanelOpen() && typeof v.openEquipSwitchTo === 'function') {
          v.openEquipSwitchTo();
          await mmWait(mmPanelOpen, 500);
        }
        if (!mmPanelOpen()) return;
      }
      mmFixUi();
      await mmRefreshNow();
      mmFixUi();
      await mmRepaintEgg();
      if (!wasOpen) v.switchToHomeUi();
      await mmSleep(100);
    } catch (e) {
      log('faltantes', e);
    } finally {
      mmHideVeil();
      MM.cleaning = false;
    }
  }
  function mmButtonState() {
    const b = document.getElementById('smm-miss-btn');
    if (b) b.classList.toggle('on', MM.on);
  }
  function mmEnsureButton() {
    const existing = document.getElementById('smm-miss-btn');
    if (!settings.miss.on) {
      if (existing) existing.remove();
      return;
    }
    const panel = document.querySelector('#equip_panel_right');
    if (!panel) return;
    const icons = panel.querySelectorAll('.ico_itemtype:not(.smm-miss-btn)');
    if (!icons.length) return;
    const first = icons[0],
      parent = first.parentElement;
    let b = existing;
    if (!b || b.parentElement !== parent) {
      if (b) b.remove();
      b = first.cloneNode(false);
      b.removeAttribute('id');
      b.className = 'ico_itemtype smm-miss-btn' + (MM.on ? ' on' : '');
      b.id = 'smm-miss-btn';
      b.onclick = (e) => {
        e.stopPropagation();
        if (MM.cleaning) return;
        if (MM.on) mmExit(false);
        else mmEnter();
      };
      parent.appendChild(b);
    }
    b.title = t('mmBtnTitle');
    const cs = getComputedStyle(parent);
    if (cs.position === 'static') parent.style.position = 'relative';
    if (cs.overflow !== 'visible') parent.style.overflow = 'visible';
    const pr = parent.getBoundingClientRect(),
      fr = first.getBoundingClientRect();
    b.style.position = 'absolute';
    b.style.margin = '0';
    b.style.width = fr.width + 'px';
    b.style.height = fr.height + 'px';
    b.style.left = fr.left - pr.left - parent.clientLeft - fr.width - 8 + 'px';
    b.style.top = fr.top - pr.top - parent.clientTop + 'px';
  }
  function mmSweep() {
    mmEnsureButton();
    // tras salir sin el candado: limpiar la vista en cuanto no estés en partida
    if (MM.dirty && !MM.on && !MM.exiting && !smmInGame()) mmCleanView();
    if (!MM.on || MM.exiting) return;
    const panel = document.querySelector('#equip_panel_right');
    if (!panel || !visibleEl(panel)) {
      if (++MM.hid >= 2) mmLeft(); // respaldo si la pestaña está en segundo plano
      return;
    }
    MM.hid = 0;
    panel.classList.add('smm-miss-mode');
    const own = mmOwnedNames();
    panel.querySelectorAll('#equip_grid .tool-tip h4').forEach((h) => {
      const item =
        h.closest('.grid-item') || (h.closest('.tool-tip') && h.closest('.tool-tip').parentElement);
      if (!item) return;
      item.classList.toggle('smm-miss-hide', !!(own && own.has(norm(h.textContent))));
    });
  }
  setInterval(() => {
    try {
      mmSweep();
    } catch (e) {
      log('faltantes', e);
    }
  }, 300);
  // Modo faltantes: los objetos ya conseguidos se ocultan y los demás cambian de columna, pero el juego sigue colocando el texto según la columna original
  // (A y B a la derecha, C a la izquierda), y algunos se salían de la ventana. Estructura real: #equip_grid > div.box_relative > div.tool-tip > [span (texto) + div.grid-item (icono)].
  // Aquí se recoloca el texto (el span) según la columna que se VE ahora.
  const mmTipStyle = document.createElement('style');
  mmTipStyle.textContent =
    ' .smm-tt-flip::after, .smm-tt-flip::before, .smm-tt-flip .tool-tip--bubble::after, .smm-tt-flip .tool-tip-text::after { display:none !important; } ';
  (document.head || document.documentElement).appendChild(mmTipStyle);
  function mmTipBox(h) {
    // el texto flotante: el elemento absoluto entre el h4 y .tool-tip (en la práctica, el <span>)
    const root = h.closest('.tool-tip');
    let n = h;
    while (n && n !== root) {
      const p = getComputedStyle(n).position;
      if (p === 'absolute' || p === 'fixed') return n;
      n = n.parentElement;
    }
    return h.closest('span') || null;
  }
  function mmTipReset(tip) {
    if (!tip) return;
    tip.style.translate = '';
    tip.classList.remove('smm-tt-flip');
    delete tip.dataset.smmDx;
  }
  function mmFixTip(wrap) {
    if (!MM.on || !wrap.isConnected || wrap.classList.contains('smm-miss-hide')) return;
    const grid = wrap.parentElement;
    if (!grid || grid.id !== 'equip_grid') return;
    const h = wrap.querySelector('.tool-tip h4');
    if (!h) return;
    const tip = mmTipBox(h);
    if (!tip) return;
    const icon = wrap.querySelector('.tool-tip .grid-item') || wrap,
      tr = tip.getBoundingClientRect(),
      cr = icon.getBoundingClientRect(),
      gr = grid.getBoundingClientRect();
    if (!tr.width || !cr.width || !gr.width) return; // el texto todavía no se muestra
    const applied = parseFloat(tip.dataset.smmDx) || 0,
      baseL = tr.left - applied,
      baseR = tr.right - applied; // posición original que le da el juego
    const ncols = Math.max(1, getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length);
    const col = Math.min(
      ncols - 1,
      Math.max(0, Math.floor(((cr.left + cr.width / 2 - gr.left) / gr.width) * ncols)),
    ); // columna que se ve ahora
    const wantLeft = ncols > 1 && col === ncols - 1,
      isLeft = (baseL + baseR) / 2 < cr.left + cr.width / 2;
    let dx = 0;
    if (wantLeft !== isLeft) {
      const gap = 8;
      dx = wantLeft ? cr.left - gap - baseR : cr.right + gap - baseL;
    }
    if (Math.round(dx) === Math.round(applied)) return;
    if (dx) {
      tip.style.translate = Math.round(dx) + 'px 0';
      tip.classList.add('smm-tt-flip');
      tip.dataset.smmDx = String(dx);
    } else mmTipReset(tip);
  }
  document.addEventListener(
    'mouseover',
    (e) => {
      if (!MM.on || !e.target || !e.target.closest) return;
      const wrap = e.target.closest('#equip_grid > div');
      if (!wrap) return;
      requestAnimationFrame(() => mmFixTip(wrap));
      setTimeout(() => mmFixTip(wrap), 70);
      setTimeout(() => mmFixTip(wrap), 220);
    },
    true,
  );
  setInterval(() => {
    if (!MM.on) document.querySelectorAll('.smm-tt-flip').forEach(mmTipReset);
  }, 700); // al salir del modo todo vuelve a como lo dibuja el juego
  function mmDiagText() {
    const out = [],
      ids = mmOwned(),
      L = mmLoadout();
    out.push('versión del script: 3.30.10');
    try {
      const names = (o) => {
        const list = [];
        for (const k in o) if (/switch|screen|ui$|home|photo|paperdoll|doll|render/i.test(k)) list.push(k);
        return list.join(', ') || 'ninguna';
      };
      out.push('pantallas vueApp: ' + names(W.vueApp));
      out.push('pantallas extern: ' + names(W.extern));
      out.push('resetPaperDoll: ' + String(W.extern.resetPaperDoll).slice(0, 300));
      out.push('switchToHomeUi: ' + String(W.vueApp.switchToHomeUi).slice(0, 300));
    } catch (e) {
      out.push('pantallas: error ' + e);
    }
    out.push('estado visual del inventario: ' + mmUiState());
    if (MM.log && MM.log.length) {
      out.push('— última restauración —');
      MM.log.forEach((x) => out.push(x));
      out.push('———');
    }
    out.push(
      'parche: ' + JSON.stringify(W.__smmBridge || null) + ' · modo: ' + (MM.on ? 'activo' : 'apagado'),
    );
    out.push(
      'inventario real: ' + (ids ? ids.size + ' · ' + Array.from(ids).slice(0, 8).join(',') : 'no capturado'),
    );
    out.push(
      'equipamiento (generateLoadoutObject): ' + (L ? JSON.stringify(L).slice(0, 500) : 'NO ENCONTRADO'),
    );
    try {
      const a1 = mmAcc();
      ['applyLoadoutObject', 'generateLoadoutObject'].forEach((k) => {
        out.push(
          k +
            ': ' +
            (a1 && typeof a1[k] === 'function'
              ? String(a1[k]).replace(/\s+/g, ' ').slice(0, 700)
              : 'NO EXISTE'),
        );
      });
    } catch (e) {}
    try {
      const a2 = mmAcc();
      ['tryEquipItem', 'setClass', 'syncToServer'].forEach((k) => {
        out.push(
          k +
            ': ' +
            (a2 && typeof a2[k] === 'function'
              ? String(a2[k]).replace(/\s+/g, ' ').slice(0, 500)
              : 'NO EXISTE'),
        );
      });
    } catch (e) {}
    try {
      const v0 = W.vueApp;
      ['showItem', 'autoSelectItem', 'showItemOnEquipScreen', 'equipSwitchTo'].forEach((k) => {
        out.push(
          'vueApp.' +
            k +
            ': ' +
            (v0 && typeof v0[k] === 'function'
              ? String(v0[k]).replace(/\s+/g, ' ').slice(0, 500)
              : 'NO EXISTE'),
        );
      });
    } catch (e) {}
    try {
      const v = W.vueApp;
      if (v) {
        out.push(
          'vueApp claves: ' +
            Object.keys(v)
              .filter((k) => /equip|item|loadout|inventory/i.test(k))
              .slice(0, 40)
              .join(', '),
        );
        if (v.equip && typeof v.equip === 'object')
          out.push('vueApp.equip claves: ' + Object.keys(v.equip).slice(0, 60).join(', '));
      } else out.push('vueApp: no existe');
    } catch (e) {}
    try {
      if (MM.snap) {
        const nm = (id) => {
          const it = mmItem(id);
          return it ? it.name || it.item_name || it.itemName || it.title : '?';
        };
        out.push(
          'guardado (nombres): ' +
            ['hatId', 'stampId', 'grenadeId', 'meleeId'].map((k) => k + '=' + nm(MM.snap[k])).join(' · '),
        );
      }
    } catch (e) {}
    try {
      const a0 = mmAcc();
      if (a0 && typeof a0.getEquippedItems === 'function')
        out.push('getEquippedItems: ' + JSON.stringify(a0.getEquippedItems()).slice(0, 300));
    } catch (e) {
      out.push('getEquippedItems: error ' + e);
    }
    try {
      const a = W.extern && W.extern.account;
      out.push('extern.account claves: ' + (a ? Object.keys(a).slice(0, 60).join(', ') : '(no existe)'));
      if (a) {
        const fn = [];
        let o = a,
          d = 0;
        while (o && d++ < 3) {
          Object.getOwnPropertyNames(o).forEach((k) => {
            try {
              if (typeof a[k] === 'function' && /loadout|equip|item|save|sync/i.test(k)) fn.push(k);
            } catch (e) {}
          });
          o = Object.getPrototypeOf(o);
        }
        out.push('extern.account funciones: ' + Array.from(new Set(fn)).slice(0, 40).join(', '));
      }
    } catch (e) {}
    try {
      const id = ids && Array.from(ids)[0];
      const it = id && mmItem(id);
      out.push('item de ejemplo: ' + (it ? JSON.stringify(it).slice(0, 400) : '(ninguno)'));
    } catch (e) {}
    const panel = document.querySelector('#equip_panel_right');
    if (panel) {
      const sel = Array.from(
        panel.querySelectorAll(
          '#equip_grid [class*="select" i], #equip_grid [class*="equip" i], #equip_grid [class*="active" i]',
        ),
      ).slice(0, 3);
      out.push('seleccionados en la lista: ' + sel.length);
      sel.forEach((e) => out.push(e.outerHTML.slice(0, 500)));
      const g = panel.querySelector('#equip_grid .grid-item');
      out.push('primer item de la lista: ' + (g ? g.outerHTML.slice(0, 500) : '(ninguno)'));
      const tab = panel.querySelector('.ico_itemtype:not(.smm-miss-btn)');
      out.push(
        'primer icono: ' +
          (tab ? tab.outerHTML.slice(0, 300) + ' | padre: ' + tab.parentElement.className : '(ninguno)'),
      );
    }
    return out.join('\n');
  }
  function mmDiagUpdate() {
    if (!MM.diagEl || !missWin.isOpen()) return;
    const br = W.__smmBridge;
    const ids = mmOwned();
    MM.diagEl.textContent =
      t('mmBridge') +
      ': ' +
      (br ? (br.patched ? t('mmApplied') : t('mmNotApplied')) : t('mmNotInstalled')) +
      ' · ' +
      t('mmInv') +
      ': ' +
      (ids ? ids.size : t('mmNo')) +
      ' · ' +
      t('mmLoad') +
      ': ' +
      (mmLoadout() ? t('mmYes') : t('mmNo')) +
      ' · ' +
      t('mmMode') +
      ': ' +
      (MM.on ? t('mmOn') : t('mmOff'));
  }
  setInterval(() => {
    if (!idle()) mmDiagUpdate();
  }, 500);
  const missWin = createModuleWindow('miss', 'modMiss', (body, A) => {
    const REAL = body;
    if (A) body = document.createElement('div');
    const o = settings.miss;
    const toggleRow = (label, key) => {
      const row = el('div', 'sw-row');
      row.appendChild(el('span', '', label));
      row.appendChild(el('div', 'sw-check' + (o[key] ? ' on' : '')));
      row.onclick = () => {
        o[key] = !o[key];
        saveSettings();
        mmEnsureButton();
        missWin.render();
      };
      return row;
    };
    body.appendChild(toggleRow(t('mmBtnOn'), 'on'));

    if (!A) {
      body.appendChild(diagBox(mmDiagText));
      body.appendChild(el('div', 'sw-note', t('mmNote')));
      return;
    }
    body = REAL;
    body.appendChild(el('div', 'sw-sec', t('mmDiag')));
    MM.diagEl = el('div', 'sw-note');
    body.appendChild(MM.diagEl);
    mmDiagUpdate();
    const box = el('div', 'sw-box');
    const btns = el('div', 'sw-btns');
    btns.style.marginTop = '0';
    const exit = el('button', 'sw-btn', t('mmExitNow'));
    exit.onclick = () => mmExit(false);
    btns.appendChild(exit);
    box.appendChild(btns);
    body.appendChild(box);
    body.appendChild(diagBox(mmDiagText));
    body.appendChild(el('div', 'sw-note', t('mmNote')));
  });
  Object.assign(I18N.es, {
    modInfo: 'Info del objeto',
    infoHint: 'Pulsa «?» en una casilla del inventario para ver su información.',
    infoVer: 'Versión en que salió',
    infoNoVer: 'No indicada en la wiki.',
    infoHow: 'Cómo conseguirlo',
    infoNoHow: 'La wiki no lo indica.',
    infoFun: 'Dato curioso',
    infoNotes: 'Notas',
    infoCW: 'Chick’n Winner',
    infoTier: (n) => 'Tier ' + n + ' · ' + TIERS[n].name + ' (' + TIERS[n].rate + ')',
    infoLoading: 'Consultando la wiki…',
    infoNotFound: (n) =>
      'La wiki no tiene datos de «' + n + '» (la página está incompleta o lo escribe distinto).',
    infoErr: 'No pude consultar la wiki (¿sin conexión?). Vuelve a pulsar «?».',
    infoAll: 'Todo sobre',
    infoAllCW: 'Todo sobre Chick’n Winner',
    infoShowQ: 'Mostrar el botón «?» en el inventario',
    infoGE: 'huevos dorados',
    infoGame: 'Datos del juego',
    infoType: 'Tipo',
    infoPrice: 'Precio en la tienda',
    infoNoBuy: 'No se compra: se consigue por eventos, regalos, códigos o premios.',
    infoShop: 'Disponible ahora en la tienda',
    infoYes: 'Sí',
    infoNo: 'No',
    infoTags: 'Etiquetas',
    infoApprox: (n) => 'Coincidencia aproximada con «' + n + '» en la wiki.',
    infoSearch: 'Buscar un objeto por nombre…',
    infoSearchGo: 'Buscar',
    infoTabInfo: 'INFO',
    infoTabSearch: 'BUSCAR',
    infoTabSet: 'AJUSTES',
    infoCopied: '¡Copiado!',
  });
  Object.assign(I18N.en, {
    modInfo: 'Item info',
    infoHint: 'Press “?” on an inventory slot to see its info.',
    infoVer: 'Version it was added',
    infoNoVer: 'Not listed on the wiki.',
    infoHow: 'How to get it',
    infoNoHow: 'The wiki doesn’t say.',
    infoFun: 'Fun fact',
    infoNotes: 'Notes',
    infoCW: 'Chick’n Winner',
    infoTier: (n) => 'Tier ' + n + ' · ' + TIERS[n].name + ' (' + TIERS[n].rate + ')',
    infoLoading: 'Checking the wiki…',
    infoNotFound: (n) => 'The wiki has no data for “' + n + '” (page incomplete or spelled differently).',
    infoErr: 'I couldn’t reach the wiki (offline?). Press “?” again.',
    infoAll: 'Everything about',
    infoAllCW: 'Everything about Chick’n Winner',
    infoShowQ: 'Show the “?” button in the inventory',
    infoGE: 'Golden Eggs',
    infoGame: 'Game data',
    infoType: 'Type',
    infoPrice: 'Shop price',
    infoNoBuy: 'Not for sale: it comes from events, gifts, codes or prizes.',
    infoShop: 'Available in the shop now',
    infoYes: 'Yes',
    infoNo: 'No',
    infoTags: 'Tags',
    infoApprox: (n) => 'Approximate match with “' + n + '” on the wiki.',
    infoSearch: 'Look up an item by name…',
    infoSearchGo: 'Search',
    infoTabInfo: 'INFO',
    infoTabSearch: 'SEARCH',
    infoTabSet: 'SETTINGS',
    infoCopied: 'Copied!',
  });
  const INFO_KEY = 'smm_info_v1';
  const INFO = (() => {
    try {
      const o = JSON.parse(localStorage.getItem(INFO_KEY) || '{}');
      return { on: o.on !== false };
    } catch (e) {
      return { on: true };
    }
  })();
  const infoSave = () => {
    try {
      localStorage.setItem(INFO_KEY, JSON.stringify(INFO));
    } catch (e) {}
  };
  const INFO_CW_URL = "https://shellshockers.fandom.com/wiki/Chick%27n_Winner#Chick'n_Winner!";
  const INFO_ALL = [
    'EggK-47',
    'Scrambler',
    'Free Ranger',
    'RPEGG',
    'Whipper',
    'Crackshot',
    'Tri-Hard',
    'secondary',
    'grenade',
    'melee',
    'hat',
    'stamp',
  ];
  const INFO_LABEL = {
    secondary: 'Cluck 9mm',
    stamp: 'Stamp',
    hat: 'Hat',
    grenade: 'Grenade',
    melee: 'Melee',
  };
  const infoName = (k) => INFO_LABEL[k] || k;
  const infoUrl = (k) => 'https://shellshockers.fandom.com/wiki/' + CNT_PAGES[k];
  const INFO_DBG = {
    sweeps: 0,
    panel: false,
    visible: false,
    cells: 0,
    buttons: 0,
    key: null,
    clicks: 0,
    last: '',
    err: '',
    how: '',
    html: '',
  };
  const INFO_Q = { v: '', list: null, busy: false, run: 0 };
  const infoPages = {};
  const INFO_ERR = {};
  const INFO_S = {
    name: '',
    key: null,
    state: '',
    row: null,
    tier: null,
    game: null,
    approx: false,
    img: '',
  };
  const INFO_STOP = ['grenade', 'grenades', 'skin', 'hat', 'stamp', 'the', 'of', 'and', 'new'];
  function infoCellText(c) {
    const k = c.cloneNode(true);
    k.querySelectorAll('img').forEach((im) => {
      const a = im.getAttribute('alt') || im.getAttribute('data-image-name') || '';
      im.replaceWith(/egg/i.test(a) ? ' ' + t('infoGE') + ' ' : '');
    });
    k.querySelectorAll('br').forEach((b) => b.replaceWith('\n'));
    k.querySelectorAll('p,li,div').forEach((b) => b.appendChild(document.createTextNode('\n')));
    k.querySelectorAll('sup,style,script').forEach((b) => b.remove());
    return k.textContent
      .replace(/[ \t\u00a0]+/g, ' ')
      .replace(/ ?\n ?/g, '\n')
      .replace(/\n{2,}/g, '\n')
      .trim();
  }
  function infoParse(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html'),
      rows = [];
    doc.querySelectorAll('table').forEach((table) => {
      let idx = null;
      table.querySelectorAll('tr').forEach((tr) => {
        const cells = [...tr.children],
          tx = cells.map((c) => c.textContent.trim().toLowerCase());
        const iN = tx.findIndex((x) => x === 'name' || x === 'item name');
        if (iN !== -1) {
          idx = {
            n: iN,
            h: tx.findIndex((x) => /obtain/.test(x)),
            o: tx.findIndex((x) => /^notes?$/.test(x)),
            v: tx.findIndex((x) => /version/.test(x)),
          };
          return;
        }
        if (!idx || cells.length <= idx.n) return;
        let name = infoCellText(cells[idx.n]).split('\n')[0].trim();
        if (!name) {
          const im = cells[idx.n].querySelector('img');
          name = im ? (im.getAttribute('alt') || '').trim() : '';
        }
        if (!name || name.length > 80) return;
        const get = (i) => (i >= 0 && cells[i] ? infoCellText(cells[i]) : '');
        let fun = '';
        const take = (txt) => {
          const out = [];
          txt.split('\n').forEach((ln) => {
            const m = /^(.*?)\bfun\s*fact\s*[:\-–—]?\s*(.*)$/i.exec(ln);
            if (m) {
              if (m[1].trim()) out.push(m[1].trim());
              fun += (fun ? ' ' : '') + m[2].trim();
            } else out.push(ln);
          });
          return out.join('\n').trim();
        };
        const how = take(get(idx.h)),
          notes = take(get(idx.o));
        const pics = [cells[idx.n], ...cells.filter((c, i) => i !== idx.n && i !== idx.h && i !== idx.o)]
          .map((c) => c.querySelector('img'))
          .filter(Boolean);
        const img =
          pics
            .map((p) => p.getAttribute('data-src') || p.getAttribute('src') || '')
            .find((u) => /^https:\/\/static\.wikia\.nocookie\.net\//.test(u)) || '';
        rows.push({ name, how, notes, img, fun: fun.trim(), ver: get(idx.v).split('\n')[0].trim() });
      });
    });
    return rows;
  }
  function infoLoad(key) {
    if (infoPages[key]) return infoPages[key].promise;
    const rec = { state: 'cargando', rows: [] };
    infoPages[key] = rec;
    rec.promise = new Promise((res) => {
      const fail = (why) => {
        rec.state = 'error';
        INFO_ERR[key] = why;
        delete infoPages[key];
        res(rec);
      };
      if (typeof GM_xmlhttpRequest !== 'function') return fail('GM_xmlhttpRequest no disponible');
      GM_xmlhttpRequest({
        method: 'GET',
        url:
          'https://shellshockers.fandom.com/api.php?action=parse&prop=text&format=json&redirects=1&page=' +
          encodeURIComponent(CNT_PAGES[key]),
        timeout: 20000,
        onerror: () => fail('error de red'),
        ontimeout: () => fail('tiempo agotado'),
        onload: (r) => {
          if (r.status && r.status !== 200) return fail('HTTP ' + r.status);
          let html;
          try {
            html = JSON.parse(r.responseText).parse.text['*'];
          } catch (e) {
            return fail('respuesta no válida');
          }
          try {
            rec.rows = infoParse(html);
          } catch (e) {
            return fail('error al leer la tabla: ' + e);
          }
          if (!rec.rows.length) return fail('sin filas (tabla no reconocida)');
          delete INFO_ERR[key];
          rec.state = 'ok';
          res(rec);
        },
      });
    });
    return rec.promise;
  }
  const infoWords = (x) =>
    String(x || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim()
      .split(' ')
      .filter(Boolean);
  function infoLev1(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    if (a.length === b.length) {
      let i = 0;
      while (i < a.length && a[i] === b[i]) i++;
      if (i < a.length - 1 && a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
        return true;
    }
    let i = 0,
      j = 0,
      d = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) {
        i++;
        j++;
        continue;
      }
      if (++d > 1) return false;
      if (a.length > b.length) i++;
      else if (a.length < b.length) j++;
      else {
        i++;
        j++;
      }
    }
    return d + (a.length - i) + (b.length - j) <= 1;
  }
  const infoSame = (x, y) => x === y || (x.length >= 5 && y.length >= 5 && infoLev1(x, y));
  function infoNamed(text) {
    let words = infoWords(text);
    const keys = [];
    INFO_ALL.forEach((k) => {
      for (const nm of [k, infoName(k)]) {
        const target = infoWords(nm).join(''),
          n = infoWords(nm).length;
        for (let len of [n, 1, 2])
          for (let i = 0; i + len <= words.length; i++) {
            if (infoSame(words.slice(i, i + len).join(''), target)) {
              words.splice(i, len);
              keys.push(k);
              return;
            }
          }
      }
    });
    return { keys, words };
  }
  function infoCandidates(rows, name, key) {
    const stop = new Set(INFO_STOP.concat(infoWords(infoName(key || ''))));
    const tk = (x) => infoWords(x).filter((w) => !stop.has(w));
    const a = tk(name),
      exact = norm(name);
    return rows
      .map((r) => {
        const b = tk(r.name);
        let inter = 0;
        a.forEach((x) => {
          if (b.some((y) => infoSame(x, y))) inter++;
        });
        let sc = 0;
        if (norm(r.name) === exact) sc = 2;
        else if (a.length && b.length && inter) {
          sc = inter / Math.max(a.length, b.length);
          if (inter === Math.min(a.length, b.length)) sc = Math.max(sc, 0.7);
        }
        return { r, sc };
      })
      .filter((x) => x.sc > 0)
      .sort((p, q) => q.sc - p.sc);
  }
  // Coincidencia por palabras (el orden o los nombres de la wiki suelen variar). Si hay empate dudoso, mejor no mostrar nada que mostrar algo equivocado.
  function infoFindRow(rows, name, key) {
    const c = infoCandidates(rows, name, key);
    if (!c.length) return null;
    if (c[0].sc >= 2) return { row: c[0].r, approx: false };
    if (c[0].sc < 0.6) return null;
    if (c[1] && c[1].sc === c[0].sc && norm(c[1].r.name) !== norm(c[0].r.name)) return null;
    return { row: c[0].r, approx: true };
  }
  // Datos del propio juego (precio, disponibilidad, etiquetas): sirven aunque la wiki no tenga el objeto
  function infoGame(name) {
    const key = norm(name);
    try {
      const e = W.vueApp && W.vueApp.equip;
      for (const lst of [e && e.showingItems, e && e._showingItems]) {
        if (!lst || typeof lst.length !== 'number') continue;
        for (let i = 0; i < lst.length; i++) {
          const it = lst[i] && (lst[i].item || lst[i]);
          const nm = it && (it.name || it.item_name);
          if (nm && norm(nm) === key) return it;
        }
      }
      const ids = mmOwned();
      if (ids)
        for (const id of ids) {
          const it = mmItem(id);
          if (it && it.name && norm(it.name) === key) return it;
        }
    } catch (e) {}
    return null;
  }
  // La imagen se baja con GM_xmlhttpRequest para que el juego no la bloquee
  const infoPics = new Map();
  function infoWikiImg(url, target) {
    if (!url || typeof GM_xmlhttpRequest !== 'function') return;
    if (!infoPics.has(url))
      infoPics.set(
        url,
        new Promise((res) => {
          const fail = () => {
            infoPics.delete(url);
            res('');
          };
          GM_xmlhttpRequest({
            method: 'GET',
            url,
            responseType: 'blob',
            timeout: 20000,
            onerror: fail,
            ontimeout: fail,
            onload: (r) => {
              if ((r.status && r.status !== 200) || !r.response) return fail();
              const fr = new FileReader();
              fr.onload = () => res(fr.result);
              fr.onerror = fail;
              fr.readAsDataURL(r.response);
            },
          });
        }),
      );
    infoPics.get(url).then((d) => {
      if (d) {
        target.src = d;
        target.style.visibility = 'visible';
      }
    });
  }
  // Buscar: si el texto es el nombre de un set (varios objetos), enseña la lista para elegir
  async function infoSearchSet(text) {
    const run = ++INFO_Q.run;
    INFO_Q.list = null;
    INFO_Q.busy = true;
    infoRender();
    const { keys: named, words } = infoNamed(text);
    const recs = await Promise.all(
      (named.length ? named : INFO_ALL).map(async (k) => ({ k, rec: await infoLoad(k) })),
    );
    if (run !== INFO_Q.run) return;
    INFO_Q.busy = false;
    const list = [];
    let exact = null;
    recs.forEach(({ k, rec }) =>
      rec.rows.forEach((r) => {
        if (norm(r.name) === norm(text)) exact = { name: r.name, key: k };
        const b = infoWords(r.name);
        if (
          words.length &&
          words.every((x) => b.some((y) => infoSame(x, y) || (x.length >= 3 && y.startsWith(x))))
        )
          list.push({ name: r.name, key: k, img: r.img });
      }),
    );
    if (exact) return infoOpen(exact.name, exact.key);
    if (list.length === 1) return infoOpen(list[0].name, list[0].key);
    if (!list.length) return infoOpen(text, null);
    INFO_Q.list = list.slice(0, 60);
    infoRender();
  }
  async function infoOpen(name, key, img) {
    INFO_S.name = name;
    INFO_S.key = key && CNT_PAGES[key] ? key : null;
    INFO_S.state = 'cargando';
    INFO_S.row = null;
    INFO_S.approx = false;
    INFO_S.tier = lookupTier(name);
    INFO_S.game = infoGame(name);
    INFO_S.img = img || infoIconFor(name);
    INFO_TAB = 'info';
    infoWin.open();
    infoWin.render();
    // si el texto nombra un arma («… crackshot»), buscar solo en la página de esa arma
    const { keys: named, words } = infoNamed(name),
      query = !INFO_S.key && named.length ? words.join(' ') : name;
    const keys = INFO_S.key ? [INFO_S.key] : named.length ? named : INFO_ALL;
    let row = null,
      approx = false,
      fails = 0,
      best = 0,
      bestKey = null;
    for (const k of keys) {
      const rec = await infoLoad(k);
      if (INFO_S.name !== name) return;
      if (rec.state !== 'ok') {
        fails++;
        continue;
      }
      // se queda con la MEJOR coincidencia de todas las páginas, no con la primera
      const m = infoFindRow(rec.rows, query, k);
      if (!m) continue;
      const sc = infoCandidates(rec.rows, query, k)[0].sc;
      if (sc > best) {
        best = sc;
        row = m.row;
        approx = m.approx;
        bestKey = k;
      }
      if (!approx && row) break; // nombre exacto
    }
    if (bestKey) INFO_S.key = bestKey;
    if (INFO_S.name !== name) return;
    INFO_S.row = row;
    INFO_S.approx = approx;
    INFO_S.state = row ? 'ok' : fails === keys.length ? 'error' : 'nofound';
    infoWin.render();
  }
  function infoDiagText() {
    const out = [
      'versión del script: 3.19.0',
      'objeto: ' + INFO_S.name,
      'página: ' + INFO_S.key,
      'estado: ' + INFO_S.state + (INFO_S.approx ? ' (aproximado)' : ''),
      'GM_xmlhttpRequest: ' + typeof GM_xmlhttpRequest,
      'botones «?»: ' + JSON.stringify(INFO_DBG),
    ];
    INFO_ALL.forEach((k) => {
      const rec = infoPages[k];
      out.push(
        k +
          ': ' +
          (rec && rec.state === 'ok'
            ? 'ok, filas=' + rec.rows.length
            : INFO_ERR[k]
              ? 'error: ' + INFO_ERR[k]
              : rec
                ? rec.state
                : 'sin consultar'),
      );
    });
    const rec = INFO_S.key && infoPages[INFO_S.key];
    if (rec && rec.rows.length) {
      out.push(
        'nombres en la wiki: ' +
          rec.rows
            .slice(0, 40)
            .map((r) => r.name)
            .join(' | '),
      );
      out.push(
        'candidatos: ' +
          infoCandidates(rec.rows, INFO_S.name, INFO_S.key)
            .slice(0, 3)
            .map((c) => c.r.name + ' (' + c.sc.toFixed(2) + ')')
            .join(' | '),
      );
    }
    try {
      out.push(
        'objeto del juego: ' + (INFO_S.game ? JSON.stringify(INFO_S.game).slice(0, 500) : 'no encontrado'),
      );
    } catch (e) {}
    return out.join('\n');
  }
  // ── Ventana de info con el mismo estilo que los popups del juego (clases del propio juego: popup_window, ss_bigtab, ss_button…) ──
  let INFO_TAB = 'info';
  const infoPop = { root: null, overlay: null, open: false };
  function infoClose() {
    infoPop.open = false;
    if (infoPop.root) {
      infoPop.root.style.display = 'none';
      infoPop.overlay.style.display = 'none';
    }
  }
  function infoEnsure() {
    if (infoPop.root) return;
    const ov = el('div');
    ov.style.cssText =
      'position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147482000;background:rgba(0,0,0,.45);display:none;';
    ov.onclick = infoClose;
    const root = el('div', 'popup_window popup_lg centered roundme_md');
    root.style.cssText = 'position:fixed;z-index:2147482001;display:none;max-height:92vh;';
    ['keydown', 'keyup', 'keypress'].forEach((ev) => root.addEventListener(ev, (e) => e.stopPropagation()));
    document.body.appendChild(ov);
    document.body.appendChild(root);
    infoPop.root = root;
    infoPop.overlay = ov;
    window.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape' && infoPop.open) infoClose();
      },
      true,
    );
  }
  function infoRender() {
    if (!infoPop.open || !infoPop.root) return;
    const root = infoPop.root;
    root.textContent = '';
    const sI = INFO_S;
    const close = el('button', 'popup_close clickme roundme_sm');
    close.innerHTML = '<i class="fas fa-times text_white fa-2x"></i>';
    close.onclick = infoClose;
    root.appendChild(close);
    const wrap = el('div', 'friends-popup');
    root.appendChild(wrap);
    const infoH1 = el('h1', 'roundme_sm friends-title', (sI.name || t('modInfo')).toUpperCase());
    {
      const row = el('div');
      row.style.cssText =
        'display:' +
        (settings.logo.infoOn ? 'flex' : 'none') +
        ';align-items:center;justify-content:flex-start;padding:0 4px 6px;';
      const il = document.createElement('img');
      il.src = SMM_WORDMARK;
      il.alt = 'Neonix';
      il.draggable = false;
      il.className = 'smm-info-logo smm-info-wm';
      il.style.cssText = 'display:block;object-fit:contain;pointer-events:none;';
      smmStyleInfo(il);
      row.appendChild(il);
      wrap.appendChild(row);
    } // wordmark arriba a la izquierda, en su propia fila encima del título (así nunca tapa el nombre)
    wrap.appendChild(infoH1);
    const tabs = el('div', 'friends-tabs f_row');
    [
      ['info', 'infoTabInfo'],
      ['search', 'infoTabSearch'],
      ['set', 'infoTabSet'],
    ].forEach(([id, k]) => {
      const b = el(
        'button',
        'ss_bigtab box_relative bevel_blue roundme_md font-sigmar f_row align-items-center justify-content-center gap-sm' +
          (INFO_TAB === id ? ' selected' : ''),
        t(k),
      );
      b.onclick = () => {
        INFO_TAB = id;
        infoRender();
      };
      tabs.appendChild(b);
    });
    wrap.appendChild(tabs);
    const scroll = el('div', 'friends-scroll');
    scroll.style.cssText = 'max-height:56vh;overflow-y:auto;';
    wrap.appendChild(scroll);
    const panel = el(
      'div',
      'ss_paddingright_lg ss_paddingtop_lg ss_paddingbottom_lg ss_paddingleft_lg roundme_sm',
    );
    panel.style.cssText = 'background:rgba(0,0,0,.32);margin-top:10px;';
    scroll.appendChild(panel);
    const lab = (x) => {
      const h = el('h5', 'text_white', x);
      h.style.cssText =
        'margin:14px 0 4px;font-size:15px;font-weight:700;letter-spacing:.4px;text-shadow:0 1px 2px rgba(0,0,0,.75);';
      return h;
    };
    const val = (x, bad) => {
      const d = el('div', '', x);
      d.style.cssText =
        'white-space:pre-wrap;word-break:break-word;font-size:15px;font-weight:600;line-height:1.45;text-shadow:0 1px 2px rgba(0,0,0,.65);color:' +
        (bad ? '#ff9a9a' : '#fff') +
        ';';
      return d;
    };
    const link = (label, url) => {
      const d = el('div');
      d.style.cssText =
        'margin-top:10px;font-size:14px;font-weight:700;color:#fff;word-break:break-all;text-shadow:0 1px 2px rgba(0,0,0,.65);';
      d.appendChild(document.createTextNode(label + ' '));
      const a = el('a', '', url.replace(/^https?:\/\//, ''));
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.style.cssText = 'color:#7cc0ff;text-decoration:underline;';
      d.appendChild(a);
      return d;
    };
    if (INFO_TAB === 'info') {
      if (sI.img) {
        const ib = el('div');
        ib.style.cssText = 'text-align:center;margin-bottom:6px;';
        const im = el('img');
        im.src = sI.img;
        im.style.cssText =
          'width:150px;height:150px;object-fit:contain;filter:drop-shadow(0 3px 6px rgba(0,0,0,.55));';
        ib.appendChild(im);
        panel.appendChild(ib);
      }
      if (!sI.img && sI.row && sI.row.img) {
        const im = el('img');
        im.alt = '';
        im.style.cssText =
          'display:block;margin:0 auto 6px;width:150px;height:150px;object-fit:contain;visibility:hidden;';
        panel.appendChild(im);
        infoWikiImg(sI.row.img, im);
      }
      if (!sI.name) panel.appendChild(val(t('infoHint')));
      else {
        if (sI.state === 'cargando') panel.appendChild(val(t('infoLoading')));
        else if (sI.state === 'error') panel.appendChild(val(t('infoErr'), true));
        else if (sI.state === 'nofound') panel.appendChild(val(t('infoNotFound')(sI.name)));
        else if (sI.row) {
          const r = sI.row,
            ver = r.ver && !/^n\/?a$/i.test(r.ver) ? r.ver : '';
          if (sI.approx) panel.appendChild(val(t('infoApprox')(r.name)));
          panel.appendChild(lab(t('infoVer')));
          panel.appendChild(val(ver || t('infoNoVer')));
          panel.appendChild(lab(t('infoHow')));
          panel.appendChild(val(r.how || t('infoNoHow')));
          if (r.notes) {
            panel.appendChild(lab(t('infoNotes')));
            panel.appendChild(val(r.notes));
          }
          if (r.fun) {
            panel.appendChild(lab(t('infoFun')));
            panel.appendChild(val(r.fun));
          }
        }
        const g = sI.game;
        if (g && sI.state !== 'cargando') {
          const lines = [];
          if (g.item_type_name) lines.push(t('infoType') + ': ' + g.item_type_name);
          const buy = typeof g.price === 'number' && g.price > 0 && g.price < 1e8 && g.unlock !== 'manual';
          lines.push(buy ? t('infoPrice') + ': ' + g.price : t('infoNoBuy'));
          if (typeof g.is_available === 'boolean')
            lines.push(t('infoShop') + ': ' + (g.is_available ? t('infoYes') : t('infoNo')));
          const tags = g.item_data && Array.isArray(g.item_data.tags) ? g.item_data.tags.filter(Boolean) : [];
          if (tags.length) lines.push(t('infoTags') + ': ' + tags.slice(0, 10).join(', '));
          panel.appendChild(lab(t('infoGame')));
          panel.appendChild(val(lines.join('\n')));
        }
        if (sI.tier) {
          panel.appendChild(lab(t('infoCW')));
          panel.appendChild(val(t('infoTier')(sI.tier)));
        }
        if (sI.key) panel.appendChild(link(t('infoAll') + ' ' + infoName(sI.key) + ':', infoUrl(sI.key)));
        if (sI.tier) panel.appendChild(link(t('infoAllCW') + ':', INFO_CW_URL));
      }
    } else if (INFO_TAB === 'search') {
      const go = () => {
        const v = INFO_Q.v.trim();
        if (v) infoSearchSet(v);
      };
      const row = el('div', 'f_row align-items-center gap-sm');
      const inp = el('input', 'ss_field');
      inp.type = 'text';
      inp.placeholder = t('infoSearch');
      inp.value = INFO_Q.v;
      inp.spellcheck = false;
      inp.style.flex = '1';
      inp.oninput = () => {
        INFO_Q.v = inp.value;
      };
      inp.onkeydown = (e) => {
        if (e.key === 'Enter') go();
      };
      const btn = el('button', 'ss_button btn_blue bevel_blue btn_sm', t('infoSearchGo'));
      btn.onclick = go;
      row.appendChild(inp);
      row.appendChild(btn);
      panel.appendChild(row);
      setTimeout(() => {
        try {
          inp.focus();
        } catch (e) {}
      }, 30);
      if (INFO_Q.busy) panel.appendChild(val(t('infoLoading')));
      (INFO_Q.list || []).forEach((it) => {
        const b = el('button', 'ss_button btn_blue bevel_blue btn_sm');
        b.style.cssText =
          'display:flex;align-items:center;gap:10px;width:100%;margin-top:8px;text-align:left;';
        const im = el('img');
        im.alt = '';
        im.style.cssText = 'width:44px;height:44px;object-fit:contain;visibility:hidden;';
        b.appendChild(im);
        infoWikiImg(it.img, im);
        b.appendChild(el('span', '', it.name + ' · ' + infoName(it.key)));
        b.onclick = () => infoOpen(it.name, it.key);
        panel.appendChild(b);
      });
    } else {
      const lb = el('label', 'ss_checkbox label', t('infoShowQ') + ' ');
      const cb = el('input');
      cb.type = 'checkbox';
      cb.checked = INFO.on;
      cb.onchange = () => {
        INFO.on = cb.checked;
        infoSave();
        infoSweep();
      };
      lb.appendChild(cb);
      lb.appendChild(el('span', 'checkmark'));
      panel.appendChild(lb);
      panel.appendChild(lab(t('diagBtn')));
      const row = el('div', 'f_row align-items-center gap-sm');
      const ta = el('textarea', 'ss_field');
      ta.readOnly = true;
      ta.rows = 8;
      ta.style.cssText = 'display:none;width:100%;margin-top:8px;font:12px monospace;';
      const fill = () => {
        let x = '';
        try {
          x = infoDiagText();
        } catch (e) {
          x = 'error: ' + e;
        }
        ta.value = x;
        ta.style.display = 'block';
        return x;
      };
      const b1 = el('button', 'ss_button btn_blue bevel_blue btn_sm', t('diagBtn'));
      b1.onclick = () => {
        fill();
        ta.focus();
        ta.select();
      };
      const b2 = el('button', 'ss_button btn_yolk bevel_yolk btn_sm', t('diagCopy'));
      b2.onclick = async () => {
        const x = fill();
        let ok = false;
        try {
          await navigator.clipboard.writeText(x);
          ok = true;
        } catch (e) {
          try {
            ta.focus();
            ta.select();
            ok = document.execCommand('copy');
          } catch (e2) {}
        }
        if (ok) {
          b2.textContent = t('infoCopied');
          setTimeout(() => {
            b2.textContent = t('diagCopy');
          }, 1500);
        }
      };
      row.appendChild(b1);
      row.appendChild(b2);
      panel.appendChild(row);
      panel.appendChild(ta);
    }
  }
  const infoWin = {
    isOpen: () => infoPop.open,
    open: () => {
      infoEnsure();
      infoPop.open = true;
      infoPop.root.style.display = '';
      infoPop.overlay.style.display = 'block';
    },
    close: infoClose,
    toggle: () => {
      if (infoPop.open) infoClose();
      else {
        infoWin.open();
        infoRender();
      }
    },
    render: infoRender,
  };
  registerModule({
    id: 'iteminfo',
    category: { id: 'inv', order: 3, label: () => t('catInv') },
    name: () => t('modInfo'),
    isOpen: () => infoWin.isOpen(),
    toggle: () => infoWin.toggle(),
  });
  function infoCtx() {
    const panel = document.querySelector('#equip_panel_right');
    if (!panel || !visibleEl(panel)) return null;
    const active = panel.querySelector('.ico_itemtype.selected:not(.smm-miss-btn)');
    const type = CNT_TYPES.find((x) => active && active.classList.contains('type-selector-' + x));
    const h3 = panel.querySelector('.equip-title'),
      title = ((h3 && h3.firstChild && h3.firstChild.textContent) || '').trim();
    let key = type === 'primary' ? title : type;
    if (key && !CNT_PAGES[key]) key = Object.keys(CNT_PAGES).find((k) => norm(k) === norm(key)) || null;
    return { panel, type, key };
  }
  // Copia el icono (canvas) que el juego dibuja en la casilla, para mostrarlo en la ventana de info
  function infoGrabIcon(cell) {
    try {
      const cv =
        cell.querySelector('canvas.equip_icon') ||
        cell.querySelector('canvas') ||
        (cell.parentElement && cell.parentElement.querySelector('canvas'));
      if (!cv || !cv.width || !cv.height) return '';
      const o = document.createElement('canvas');
      o.width = cv.width;
      o.height = cv.height;
      const cx = o.getContext('2d');
      cx.drawImage(cv, 0, 0);
      const d = cx.getImageData(0, 0, o.width, o.height).data;
      let any = false;
      for (let i = 3; i < d.length; i += 32)
        if (d[i]) {
          any = true;
          break;
        }
      return any ? o.toDataURL('image/png') : '';
    } catch (e) {
      return '';
    }
  }
  function infoIconFor(name) {
    try {
      const key = norm(name);
      for (const cell of document.querySelectorAll('#equip_grid .grid-item'))
        if (norm(infoCellName(cell)) === key) return infoGrabIcon(cell);
    } catch (e) {}
    return '';
  }
  function infoCellName(cell) {
    let h = cell.querySelector('.tool-tip h4'),
      how = 'dentro';
    if (!h) {
      const p = cell.parentElement;
      if (p && p.querySelectorAll('.grid-item').length === 1) {
        h = p.querySelector('.tool-tip h4');
        how = 'padre';
      }
    }
    if (!h) {
      for (const sb of [cell.nextElementSibling, cell.previousElementSibling]) {
        if (sb && sb.matches && sb.matches('.tool-tip')) {
          h = sb.querySelector('h4');
          how = 'hermano';
          break;
        }
      }
    }
    if (!h) {
      const grid = cell.closest('#equip_grid');
      if (grid) {
        const cells = [...grid.querySelectorAll('.grid-item')],
          hs = [...grid.querySelectorAll('.tool-tip h4')];
        const i = cells.indexOf(cell);
        if (i >= 0 && cells.length === hs.length) {
          h = hs[i];
          how = 'orden';
        }
      }
    }
    INFO_DBG.how = h ? how : 'no encontrado';
    if (!h) {
      try {
        INFO_DBG.html = (cell.parentElement || cell).outerHTML
          .replace(/<canvas[^>]*>/g, '<canvas>')
          .slice(0, 320);
      } catch (e) {}
    }
    return h ? h.textContent.trim() : '';
  }
  function infoSweep() {
    INFO_DBG.sweeps++;
    try {
      if (!INFO.on) {
        document.querySelectorAll('.smm-q').forEach((b) => b.remove());
        return;
      }
      const panel = document.querySelector('#equip_panel_right');
      INFO_DBG.panel = !!panel;
      INFO_DBG.visible = !!panel && visibleEl(panel);
      const ctx = infoCtx();
      INFO_DBG.key = ctx ? ctx.key : null;
      if (!ctx) return;
      const cells = ctx.panel.querySelectorAll('#equip_grid .grid-item');
      INFO_DBG.cells = cells.length;
      cells.forEach((cell) => {
        if (cell.querySelector(':scope > .smm-q')) return;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'smm-q';
        b.textContent = '?';
        b.title = t('modInfo');
        const open = () => {
          const nm = infoCellName(cell),
            c = infoCtx();
          INFO_DBG.clicks++;
          INFO_DBG.last = nm || '(sin nombre)';
          if (nm) infoOpen(nm, c && c.key, infoGrabIcon(cell));
        };
        b.__open = open;
        ['mousedown', 'mouseup', 'pointerdown', 'pointerup', 'touchstart'].forEach((ev) =>
          b.addEventListener(ev, (e) => e.stopPropagation()),
        );
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          e.preventDefault();
          open();
        });
        cell.appendChild(b);
      });
      INFO_DBG.buttons = ctx.panel.querySelectorAll('.smm-q').length;
    } catch (e) {
      INFO_DBG.err = String(e).slice(0, 160);
    }
  }
  // Si el juego deja pasar los clics por encima de los hijos de la casilla (o los captura antes), se detecta el clic por posición
  const infoHit = (e) => {
    if (!INFO.on || infoPop.open || typeof e.clientX !== 'number') return null;
    for (const b of document.querySelectorAll('#equip_grid .smm-q')) {
      const r = b.getBoundingClientRect();
      if (
        r.width &&
        e.clientX >= r.left &&
        e.clientX <= r.right &&
        e.clientY >= r.top &&
        e.clientY <= r.bottom
      )
        return b;
    }
    return null;
  };
  ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'].forEach((ev) =>
    window.addEventListener(
      ev,
      (e) => {
        const b = infoHit(e);
        if (!b) return;
        e.stopPropagation();
        e.stopImmediatePropagation();
        e.preventDefault();
        if (ev === 'click' && b.__open) b.__open();
      },
      true,
    ),
  );
  (() => {
    const st = document.createElement('style');
    st.textContent =
      '.smm-q{position:absolute;right:4px;bottom:4px;width:18px;height:18px;padding:0;border:0;border-radius:50%;background:rgba(0,0,0,.6);color:#fff;font:700 12px/18px system-ui,sans-serif;cursor:pointer;z-index:6;opacity:.75;pointer-events:auto!important;}.smm-q:hover{opacity:1;background:#3a8dde;}';
    (document.head || document.documentElement).appendChild(st);
  })();
  setInterval(() => {
    if (!idle()) infoSweep();
  }, 400);
  // ── Logo del mod menu al costado del logo de Shell Shockers (pantalla principal) ──
  function smmPlayersVisible() {
    const pl = document.getElementById('playerList');
    if (!pl || !pl.getClientRects().length) return false;
    return Array.from(pl.querySelectorAll('.playerSlot--name')).some((n) => n.getClientRects().length > 0);
  }
  // Logo nuevo de la pantalla principal: wordmark «Neonix» (el huevo es la «o») y la X con el mismo estilo; ambos SVG sin fondo
  const SMM_WORDMARK =
      'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NDcuMiIgaGVpZ2h0PSIxMTguOCIgZmlsbD0ibm9uZSIgdmlld0JveD0iMzUuMiAxOTcuOCA0NDcuMiAxMTguOCI+CjwhLS0gU1ZHIGNyZWF0ZWQgd2l0aCBBcnJvdywgYnkgUXVpdmVyQUkgKGh0dHBzOi8vcXVpdmVyLmFpKSAtLT4KICA8ZGVmcz4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQwX2xpbmVhcl82NDQ4XzgxNTgiIHgxPSIxMi40NyIgeDI9IjEyLjQ3IiB5MT0iMzIuNTQiIHkyPSI0Ni40OCIgZ3JhZGllbnRUcmFuc2Zvcm09InNjYWxlKDYuNCkiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzAwNUZBQSIgc3RvcC1vcGFjaXR5PSIwIiBvZmZzZXQ9IjAiLz4KICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzAwNUZBQSIgb2Zmc2V0PSIuNDk0OCIvPgogICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDA1RkFBIiBzdG9wLW9wYWNpdHk9IjAiIG9mZnNldD0iMSIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQxX2xpbmVhcl82NDQ4XzgxNTgiIHgxPSIyNi40MyIgeDI9IjI2LjQzIiB5MT0iMzUuOCIgeTI9IjQ2LjI4IiBncmFkaWVudFRyYW5zZm9ybT0ic2NhbGUoNi40KSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgogICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDA1RkFBIiBzdG9wLW9wYWNpdHk9IjAiIG9mZnNldD0iMCIvPgogICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDA1RkFBIiBvZmZzZXQ9Ii40OTQ4Ii8+CiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwMDVGQUEiIHN0b3Atb3BhY2l0eT0iMCIgb2Zmc2V0PSIxIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDJfbGluZWFyXzY0NDhfODE1OCIgeDE9IjUxLjMzIiB4Mj0iNTEuMzMiIHkxPSIzNS44NCIgeTI9IjQ2LjI2IiBncmFkaWVudFRyYW5zZm9ybT0ic2NhbGUoNi40KSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgogICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDA1RkFBIiBzdG9wLW9wYWNpdHk9IjAiIG9mZnNldD0iMCIvPgogICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDA1RkFBIiBvZmZzZXQ9Ii40OTQ4Ii8+CiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwMDVGQUEiIHN0b3Atb3BhY2l0eT0iMCIgb2Zmc2V0PSIxIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDNfbGluZWFyXzY0NDhfODE1OCIgeDE9IjU5Ljk0IiB4Mj0iNTkuOTQiIHkxPSIzMS44NCIgeTI9IjQ2LjI2IiBncmFkaWVudFRyYW5zZm9ybT0ic2NhbGUoNi40KSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgogICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDA1RkFBIiBzdG9wLW9wYWNpdHk9IjAiIG9mZnNldD0iMCIvPgogICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDA1RkFBIiBvZmZzZXQ9Ii40OTQ4Ii8+CiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwMDVGQUEiIHN0b3Atb3BhY2l0eT0iMCIgb2Zmc2V0PSIxIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDRfbGluZWFyXzY0NDhfODE1OCIgeDE9IjY4Ljg2IiB4Mj0iNjguODYiIHkxPSIzNS44MiIgeTI9IjQ2LjI2IiBncmFkaWVudFRyYW5zZm9ybT0ic2NhbGUoNi40KSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgogICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDA1RkFBIiBzdG9wLW9wYWNpdHk9IjAiIG9mZnNldD0iMCIvPgogICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjMDA1RkFBIiBvZmZzZXQ9Ii40OTQ4Ii8+CiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwMDVGQUEiIHN0b3Atb3BhY2l0eT0iMCIgb2Zmc2V0PSIxIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogIDwvZGVmcz4KICA8cGF0aCBkPSJtNDAgMjk1Ljl2LTczLjkyYzAtNy42MTYgOC44MzItMTAuMyAxMy4zMS01LjU2OGw1MC42OSA1MS4ydi01Mi45M2gxNS42MnY3NS4wN2MwIDcuNDg4LTkuMDI0IDEwLjExLTE0LjAyIDUuMTJsLTUwLjM3LTUyLjY3djUzLjdoLTE1LjIzeiIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzY0NDhfODE1OCkiIGZpbGwtb3BhY2l0eT0iLjUiLz4KICA8cGF0aCBkPSJtMTgxLjIgMjk2LjJoLTI1Ljk4Yy0xMS44NCAwLTIwLjY3LTguMTI4LTIwLjY3LTIwLjg2di0yMy44N2MwLTEyLjYxIDkuMjE2LTIxLjMxIDIwLjE2LTIxLjMxaDI2LjI0YzExLjg0IDAgMjAuNjcgOCAyMC42NyAyMC42N3Y2Ljc4NGMwIDEyLjIyLTkuNzI4IDE4LjI0LTIwLjQyIDE4LjI0djIwLjM1em0tMjYuMjQtMjcuNjVoMjUuOTJjMy41ODQgMCA1Ljc2LTIuMDQ4IDUuNzYtNS42MzJ2LTEwLjA1YzAtNC4wMzItMi4xNzYtNS43Ni01LjU2OC01Ljc2aC0yNS42Yy0zLjc3NiAwLTUuNjk2IDEuNzI4LTUuNjk2IDUuNTY4djE1Ljg3aDUuMTg0eiIgZmlsbD0idXJsKCNwYWludDFfbGluZWFyXzY0NDhfODE1OCkiIGZpbGwtb3BhY2l0eT0iLjUiLz4KICA8cGF0aCBkPSJtMjk0LjUgMjk1Ljh2LTU0LjU5YzAtNy4wNCAzLjU4NC0xMS4wNyA5LjUzNi0xMS4wN2gzMC4zNGMxNi4yNiAwIDI2LjUgMTAuNDMgMjYuNSAyNS43M3Y0MC4xOWgtMTUuMDR2LTM2LjFjMC03LjA0LTQuNDgtMTEuMDctMTIuMDMtMTEuMDdoLTI0LjU4djQ2LjkxaC0xNC43MnoiIGZpbGw9InVybCgjcGFpbnQyX2xpbmVhcl82NDQ4XzgxNTgpIiBmaWxsLW9wYWNpdHk9Ii41Ii8+CiAgPHBhdGggZD0ibTM3Ni4zIDI5NS44di05Mi4wM2gxNC45OHY5Mi4wM2gtMTQuOTh6IiBmaWxsPSJ1cmwoI3BhaW50M19saW5lYXJfNjQ0OF84MTU4KSIgZmlsbC1vcGFjaXR5PSIuNSIvPgogIDxwYXRoIGQ9Im00MDEuMiAyOTUuNiAyOC42Ny0zMy43OS0yNS44Ni0yNC43aDIwLjc0bDE2IDE1LjQyIDE1LjQ5LTE1LjQyaDE5LjU4bC0yMy43NCAyNC4xMyAyNS45MiAzNC4zN2gtMTkuOWwtMTcuNzMtMTkuNDYtMTkuMDcgMTkuNDZoLTIwLjF6IiBmaWxsPSJ1cmwoI3BhaW50NF9saW5lYXJfNjQ0OF84MTU4KSIgZmlsbC1vcGFjaXR5PSIuNSIvPgogIDxwYXRoIGQ9Im0zOS44MSAyODguMnYtNzIuMzhjMC02Ljk3NiA3Ljg3Mi05LjY2NCAxMi4zNS01LjQ0bDUxLjc4IDU0LjM0di01NS4yM2gxNC4yMXY3Mi4wNmMwIDcuNjE2LTggOS45ODQtMTIuNTQgNS40NGwtNTEuMzktNTMuNTd2NTQuNzhoLTE0LjR6IiBmaWxsPSIjZmZmIiBzdHJva2U9IiMwMDdFRTUiIHN0cm9rZS13aWR0aD0iLjY0Ii8+CiAgPHBhdGggZD0ibTE4MS4yIDI4OC4xaC0yNi40M2MtMTEuNTIgMC0xOS4zMy04LjI1Ni0xOS4zMy0xOS42NXYtMTkuNzFjMC0xMi4wMyA4LjE5Mi0xOS41MiAxOC41LTE5LjUyaDI2LjgyYzExLjc4IDAgMTkuMiA4LjA2NCAxOS4yIDE5LjAxIDAgMTEuNzgtOC41NzYgMTkuNTItMTkuMDcgMTkuNTJoLTI2LjI0di0xMy44OWgyNi4xOGMzLjY0OCAwIDYuMDgtMi4xMTIgNi4wOC01LjM3NiAwLTMuNjQ4LTIuMTEyLTUuNTA0LTUuODg4LTUuNTA0aC0yNS45OGMtMy45MDQgMC02LjAxNiAyLjA0OC02LjAxNiA1Ljc2djE5LjU4YzAgMy43MTIgMi4xMTIgNS43NiA1Ljc2IDUuNzZoMjYuNDN2MTQuMDJ6IiBmaWxsPSIjZmZmIiBzdHJva2U9IiMwMDg0RjQiIHN0cm9rZS13aWR0aD0iLjY0Ii8+CiAgPHBhdGggZD0ibTI5NC43IDI4OC4xdi01MS41OGMwLTQuNjA4IDIuODgtNy4wNCA3LjQyNC03LjA0aDMyLjA2YzE1LjE3IDAgMjUuODYgMTAuNjIgMjUuODYgMjUuMjJ2MzMuNDFoLTE0LjE0di0zMi45NmMwLTYuOTc2LTQuNjcyLTExLjMzLTExLjY1LTExLjMzaC0yNS4wOXY0NC4yOWgtMTQuNDZ6IiBmaWxsPSIjZmZmIiBzdHJva2U9IiMwMDkxRjciIHN0cm9rZS13aWR0aD0iLjY0Ii8+CiAgPHBhdGggZD0ibTM3Ni4zIDI4OC4xdi01OC44OGgxNC43OHY1OC44OGgtMTQuNzh6bS0wLjE5Mi03MC44NXYtMTMuNWgxNC45OHYxMy41aC0xNC45OHoiIGZpbGw9IiNmZmYiIHN0cm9rZT0iIzAwNzVENSIgc3Ryb2tlLXdpZHRoPSIuNjQiLz4KICA8cGF0aCBkPSJtNDAxLjMgMjg4LjEgMjguOTktMzAuOTEtMjYuMy0yNy43OGgxOS41MmwxNy4wOSAxNy4xNSAxNS42OC0xNy4xNWgxOS45N2wtMjYuMTggMjcuODQgMjcuNzEgMzAuODVoLTE5LjM5bC0xNy44Ni0xOS44NC0xOS4zOSAxOS44NGgtMTkuODR6IiBmaWxsPSIjZmZmIiBzdHJva2U9IiMwMDgzRTgiIHN0cm9rZS13aWR0aD0iLjY0Ii8+CiAgPHBhdGggZD0ibTI4Ni4xIDI2Ny40YzAgMjcuMzktMTkuOTcgNDQuNzQtNDEuMzQgNDQuNzQtMjIuNjYgMC00My40Ni0xNy40MS00My40Ni00NC43NCAwLTMxLjg3IDIyLjIxLTY1LjE1IDQzLjQ2LTY1LjE1IDIxLjE4IDAgNDEuMzQgMzMuOTggNDEuMzQgNjUuMTV6IiBmaWxsPSIjMzg0MTU0IiBzdHJva2U9IiMxRDIyMkQiIHN0cm9rZS13aWR0aD0iLjY1OTYiLz4KICA8cGF0aCBkPSJtMjI5IDIyOS42IDEuMjggOGMxLjY2NCAxLjAyNCAzLjIgMi40OTYgNC4xNiA0LjIyNCAzLjU4NC0yLjYyNCA3Ljg3Mi0zLjY0OCAxMi40Mi0zLjA3MiA4Ljc2OCAxLjA4OCAxNS44MSA4LjM4NCAxNi43NyAxNy40MSAxLjkyIDAuMzIgMy41MiAwLjA2NCA1LjI0OCAwLjg5NiA0LjA5Ni0wLjM4NCA2LjkxMi0yLjgxNiA5LjM0NC01LjEyLTAuNjQtMy41ODQtMi4xMTItNy4xNjgtMy4zOTItOS4yOC0zLjIgMC4yNTYtNS45NTIgMS40NzItOC41MTIgMS40NzJsLTQuODY0LTUuMTIgMi41Ni03LjY4Yy0zLjAwOC0yLjU2LTYuNTkyLTQuNjcyLTkuNi01LjYzMmwtNS43NiA3LjQyNGgtNS40NGwtNC44LTguMTkyYy0zLjQ1NiAwLjY0LTYuOTEyIDIuMTEyLTkuNDA4IDQuNjcyeiIgZmlsbD0iI2ZmZiIgc3Ryb2tlPSIjMzg0MTU0IiBzdHJva2Utd2lkdGg9IjEuMTMyIi8+CiAgPHBhdGggZD0ibTIzNC4zIDI0NC40IDAuMjU2IDMuMDA4IDUuODg4IDMuMTM2YzQuNDgtMy4wNzIgMTEuMzktMC43MDQgMTMuNDQgNi4wMTYgMi4wNDggMS42IDQuNjA4IDIuNzUyIDYuNTkyIDIuODhsMi4zMDQtMS45ODRjMC4wNjQtMTMuMjUtMTguNTYtMjIuMTQtMjguNDgtMTMuMDZ6IiBmaWxsPSIjRjRGQjE2IiBzdHJva2U9IiMzODQxNTQiIHN0cm9rZS13aWR0aD0iMS41MDkiLz4KICA8cGF0aCBkPSJtMjEyLjkgMjM5LjljMy4yNjQgMi4wNDggOS42IDMuOTA0IDcuNjE2IDcuNzQ0LTIuNDMyIDMuMjY0LTYuOTc2IDAtMTAuMjQtMC42NC0xLjkyIDAuNTc2LTAuODk2IDQuMTYgMCA3LjQyNCAyLjU2IDIuODE2IDYuNCA0LjQxNiAxMC4wNSA1LjM3Nmw3LjIzMi0yLjE3NiA2LjMzNiAyLjU2IDIuMjQtMy4wNzJjMC4yNTYtMy4wNzIgMi45NDQtNC4xNiA0Ljk5Mi01LjM3NmwtOC40NDgtNC43MzYtMC44MzItNC40OGMtMy43MTItMy4yNjQtNy42OC02LjQtMTEuMzktNi45MTItMy4wNzIgMC42NC02Ljg0OCAyLjE3Ni03LjU1MiA0LjI4OHoiIGZpbGw9IiNmZmYiIHN0cm9rZT0iIzM4NDE1NCIgc3Ryb2tlLXdpZHRoPSIxLjEzMiIvPgogIDxwYXRoIGQ9Im0yNTEgMjU3LjFjMS4wODggNC42MDggMy4zOTIgNS44MjQtMi42ODggOS40NzJsNy44MDggNC40OCAyLjM2OCA1Ljk1MmMzLjEzNiAyLjY4OCA2LjU5MiA1LjA1NiA5Ljc5MiA1LjE4NCAyLjc1Mi0wLjQ0OCA1Ljc2LTEuODU2IDYuNjU2LTMuNDU2LTEuNDcyLTMuMDcyLTkuMDg4LTQuNDgtNi43ODQtOS4yMTYgMi41Ni00LjYwOCA3LjY4IDAuODMyIDEwLjk0IDIuMzA0IDEuNi0yLjYyNCAwLjI1Ni03Ljc0NC0xLjkyLTEwLjk0bC04LjEyOC0zLjMyOC01LjI0OCAwLjc2OC00LjAzMiAxLjZjLTIuOTQ0LTEuMDI0LTUuMzc2LTQuNjA4LTguNzY4LTYuNjU2djMuODR6IiBmaWxsPSIjZmZmIiBzdHJva2U9IiMzODQxNTQiIHN0cm9rZS13aWR0aD0iMS4xMzIiLz4KICA8cGF0aCBkPSJtMjI1LjcgMjU4LjhjLTIuODggMS4zNDQtNC4yMjQgMS4zNDQtNS44ODggMS4yOGwtOS4yMTYgNC41NDRjMC4zODQgMy41ODQgMS43MjggNy40MjQgMy4wMDggMTAuM2w4LjM4NC0xLjI4IDQuMTYgNC40MTYtMi4zMDQgOS4wMjRjMy4yNjQgMS45MiA3LjI5NiAzLjU4NCAxMC44OCA0LjIyNGw0Ljg2NC02Ljc4NGg2LjI3MmwzLjUyIDcuMzZjMy42NDggMC4xMjggNy43NDQtMS40NzIgMTAuNS0yLjgxNiAwLjI1Ni0zLjMyOCAwLTYuMjA4LTAuMzg0LTguNTEybC00LjgtNS4yNDgtMS42NjQtMi4xMTJjLTExLjI2IDcuODA4LTI2LjU2LTEuNDcyLTI3LjMzLTE0LjR6IiBmaWxsPSIjZmZmIiBzdHJva2U9IiMzODQxNTQiIHN0cm9rZS13aWR0aD0iMS4zNTMiLz4KICA8cGF0aCBkPSJtMjI2LjIgMjU4LjZjLTEuNDA4IDE0Ljk4IDE4LjgyIDIzLjk0IDI4LjggMTUuMWwtMC43MDQtMi45NDQtMy4wNzItMS42Yy05LjE1MiAyLjU2LTE2LjI2LTEuMDI0LTE3LjU0LTguMzg0bC00Ljg2NC0yLjYyNC0yLjYyNCAwLjQ0OHoiIGZpbGw9IiMyN0U1QzciIHN0cm9rZT0iIzM4NDE1NCIgc3Ryb2tlLXdpZHRoPSIxLjUwOSIvPgogIDxwYXRoIGQ9Im0yNDEuMSAyNTJjLTEuNDA4IDIuMzA0LTQuNTQ0IDIuNDk2LTQuOCA1LjE4NGwtMC4xMjggMy41ODQgMTEuMDEgNS4zMTJjMy4yNjQtMS43MjggNC44NjQtMy4wMDggNC40OC01LjU2OGwtMC41NzYtNS44ODhjLTMuMDcyLTEuOTItNi43ODQtNC4wMzItOS45ODQtMi42MjR6IiBmaWxsPSIjRjlGQUZEIiBzdHJva2U9IiMzODQxNTQiIHN0cm9rZS13aWR0aD0iMS41MDkiLz4KICA8Y2lyY2xlIGN4PSIyNDQuOCIgY3k9IjI1OC45IiByPSIzLjY4OSIgZmlsbD0iIzU4Njk4RCIvPgo8L3N2Zz4=',
    SMM_WORDMARK_R = 3.766; // proporción ancho/alto
  const SMM_X =
      'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4NS44IiBoZWlnaHQ9IjczLjIiIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjM5Ni44IDIyNS4wIDg1LjggNzMuMiI+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50NF9saW5lYXJfNjQ0OF84MTU4IiB4MT0iNjguODYiIHgyPSI2OC44NiIgeTE9IjM1LjgyIiB5Mj0iNDYuMjYiIGdyYWRpZW50VHJhbnNmb3JtPSJzY2FsZSg2LjQpIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwMDVGQUEiIHN0b3Atb3BhY2l0eT0iMCIgb2Zmc2V0PSIwIi8+CiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwMDVGQUEiIG9mZnNldD0iLjQ5NDgiLz4KICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzAwNUZBQSIgc3RvcC1vcGFjaXR5PSIwIiBvZmZzZXQ9IjEiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPHBhdGggZD0ibTQwMS4yIDI5NS42IDI4LjY3LTMzLjc5LTI1Ljg2LTI0LjdoMjAuNzRsMTYgMTUuNDIgMTUuNDktMTUuNDJoMTkuNThsLTIzLjc0IDI0LjEzIDI1LjkyIDM0LjM3aC0xOS45bC0xNy43My0xOS40Ni0xOS4wNyAxOS40NmgtMjAuMXoiIGZpbGw9InVybCgjcGFpbnQ0X2xpbmVhcl82NDQ4XzgxNTgpIiBmaWxsLW9wYWNpdHk9Ii41Ii8+CjxwYXRoIGQ9Im00MDEuMyAyODguMSAyOC45OS0zMC45MS0yNi4zLTI3Ljc4aDE5LjUybDE3LjA5IDE3LjE1IDE1LjY4LTE3LjE1aDE5Ljk3bC0yNi4xOCAyNy44NCAyNy43MSAzMC44NWgtMTkuMzlsLTE3Ljg2LTE5Ljg0LTE5LjM5IDE5Ljg0aC0xOS44NHoiIGZpbGw9IiNmZmYiIHN0cm9rZT0iIzAwODNFOCIgc3Ryb2tlLXdpZHRoPSIuNjQiLz4KPC9zdmc+',
    SMM_X_R = 1.171;
  // ¿Estás dentro de una partida? Se usan varias señales, porque ninguna sola es fiable:
  //  1) el menú lateral lleva la clase «in-game»; 2) el estado interno del juego (vueApp…game.on);
  //  3) el canvas del juego (.canvas-wrapper.gameCanvas) es lo que hay en el centro de la pantalla (ningún menú lo tapa).
  function smmInGameSignals() {
    const out = { menuClass: false, gameOn: false, canvasOnTop: false };
    try {
      out.menuClass = !!document.querySelector('#screens-menu.in-game');
    } catch (e) {}
    try {
      const d = W.vueApp && W.vueApp._ && W.vueApp._.data;
      out.gameOn = !!(d && d.game && d.game.on);
    } catch (e) {}
    try {
      const wr = document.querySelector('.canvas-wrapper.gameCanvas');
      if (wr && wr.getClientRects().length) {
        const hit = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
        out.canvasOnTop = !!(hit && (hit === wr || wr.contains(hit)));
      }
    } catch (e) {}
    return out;
  }
  function smmInGame() {
    const g = smmInGameSignals();
    return g.menuClass || g.gameOn || g.canvasOnTop;
  }
  try {
    W.__nxInGame = () => {
      const g = smmInGameSignals();
      g.result = g.menuClass || g.gameOn || g.canvasOnTop;
      return g;
    };
  } catch (e) {}
  function smmSideLogo() {
    const o = settings.logo;
    const box = document.querySelector('.screens-menu-header #logo');
    if (!box) return;
    let wrap = box.querySelector('.smm-side');
    const inGame = smmInGame(); // en partida el logo de la pantalla principal no se muestra
    if (!o.sideOn || inGame || smmPlayersVisible()) {
      if (wrap) wrap.style.display = 'none';
      return;
    }
    const main = box.querySelector('img.home-screen-logo');
    const base = Math.round((main && main.clientHeight) || 64);
    const h = Math.max(8, Math.round((base * o.sideSize) / 100));
    if (!wrap || !wrap.isConnected) {
      if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
      box.style.overflow = 'visible';
      wrap = document.createElement('div');
      wrap.className = 'smm-side';
      wrap.style.cssText =
        'position:absolute;left:100%;top:50%;margin-left:4px;display:flex;align-items:center;gap:4px;pointer-events:none;';
      const x = document.createElement('img');
      x.className = 'smm-side-x';
      x.src = SMM_X;
      x.alt = '✕';
      x.draggable = false;
      x.style.cssText = 'flex-shrink:0;object-fit:contain;pointer-events:none;';
      const mine = document.createElement('img');
      mine.className = 'smm-side-logo';
      mine.src = SMM_WORDMARK;
      mine.alt = 'Neonix';
      mine.title = 'Neonix';
      mine.draggable = false;
      mine.style.cssText = 'flex-shrink:0;object-fit:contain;pointer-events:auto;cursor:pointer;';
      mine.onclick = () => {
        try {
          setMenuOpen(!settings.menu.open);
        } catch (e) {}
      };
      wrap.appendChild(x);
      wrap.appendChild(mine);
      box.appendChild(wrap);
    }
    const im = wrap.querySelector('img.smm-side-logo'),
      x = wrap.querySelector('img.smm-side-x');
    wrap.style.display = 'flex';
    wrap.style.gap = '6px';
    wrap.style.transform = 'translate(' + o.sideX + 'px,calc(-50% + ' + o.sideY + 'px))';
    const hw = Math.round(h * 0.62),
      glow = smmGlow(o.sideGlow, 'none'); // alto del wordmark (el huevo queda del tamaño del antiguo icono)
    im.style.height = hw + 'px';
    im.style.width = Math.round(hw * SMM_WORDMARK_R) + 'px';
    im.style.margin = '0';
    im.style.filter = glow;
    const hx = Math.max(8, Math.round(((base * o.xSize) / 100) * 1.15));
    x.style.display = o.xOn ? '' : 'none';
    x.style.height = hx + 'px';
    x.style.width = Math.round(hx * SMM_X_R) + 'px';
    x.style.filter = glow;
  }
  setInterval(() => {
    try {
      smmSideLogo();
    } catch (e) {
      log('logo', e);
    }
  }, 600);
  Object.assign(I18N.es, {
    modHat: 'Combinar sombreros',
    hcEnabled: 'Activado',
    hcTest: 'Modo prueba (solo registra, NO fusiona)',
    hcA: 'Sombrero A (el que equipas)',
    hcB: 'Sombrero B (el que se le añade)',
    hcPick: 'Seleccionar',
    hcScale: 'Escala',
    hcSave: 'Guardar y recargar',
    hcOff: 'Apagar todo y recargar',
    hcPickA: 'ELIGE EL SOMBRERO A (el que equiparás)',
    hcPickB: 'ELIGE EL SOMBRERO B (el que se le añade)',
    hcSearch: 'Buscar…',
    hcCount: (n, p) =>
      n +
      ' sombreros (' +
      p +
      ' con miniatura). Abre tu inventario o la tienda de sombreros para que aparezcan más miniaturas.',
    hcNote: 'Equipa el sombrero A en el juego. Solo lo ves tú. Estado:',
    hcStOff: 'parche APAGADO (Guardar lo enciende)',
    hcStInactive: 'inactivo',
    hcStTest: 'PRUEBA',
    hcStOn: 'activo',
  });
  Object.assign(I18N.en, {
    modHat: 'Combine hats',
    hcEnabled: 'Enabled',
    hcTest: 'Test mode (only logs, does NOT merge)',
    hcA: 'Hat A (the one you equip)',
    hcB: 'Hat B (the one added to it)',
    hcPick: 'Choose',
    hcScale: 'Scale',
    hcSave: 'Save and reload',
    hcOff: 'Turn everything off and reload',
    hcPickA: 'PICK HAT A (the one you will equip)',
    hcPickB: 'PICK HAT B (the one added to it)',
    hcSearch: 'Search…',
    hcCount: (n, p) =>
      n + ' hats (' + p + ' with thumbnail). Open your inventory or the hat shop to get more thumbnails.',
    hcNote: 'Equip hat A in the game. Only you see it. Status:',
    hcStOff: 'patch OFF (Save turns it on)',
    hcStInactive: 'inactive',
    hcStTest: 'TEST',
    hcStOn: 'active',
  });
  const HCD = Object.assign({}, HC);
  const hcStatus = () =>
    !HC_HOOK
      ? t('hcStOff')
      : HC_ACTIVE
        ? (HC.test ? t('hcStTest') : t('hcStOn')) + ' (' + HC_A + ' + ' + HC_B + ')'
        : t('hcStInactive');
  // selector de sombreros con el aspecto de los popups del juego
  const hcPop = {
    root: null,
    overlay: null,
    open: false,
    target: 'a',
    q: '',
    grid: null,
    count: null,
    timer: 0,
  };
  function hcClosePicker() {
    hcPop.open = false;
    if (hcPop.root) {
      hcPop.root.style.display = 'none';
      hcPop.overlay.style.display = 'none';
    }
  }
  function hcFillGrid() {
    if (!hcPop.open || !hcPop.grid) return;
    const q = hcPop.q.trim().toLowerCase(),
      list = Array.from(HC_NAMES)
        .filter((n) => n.toLowerCase().includes(q))
        .sort();
    hcPop.count.textContent = t('hcCount')(list.length, list.filter((n) => HC_THUMBS.has(n)).length);
    const cur = hcNameOf(HCD[hcPop.target]),
      grid = hcPop.grid;
    grid.textContent = '';
    list.forEach((n) => {
      const card = el('div');
      card.title = n;
      card.style.cssText =
        'width:92px;padding:5px;border-radius:8px;cursor:pointer;text-align:center;color:#fff;background:' +
        (n === cur ? 'rgba(59,110,165,.9)' : 'rgba(0,0,0,.28)') +
        ';border:2px solid ' +
        (n === cur ? '#7ab8ff' : 'rgba(255,255,255,.12)') +
        ';';
      const box = el('div');
      box.style.cssText =
        'width:80px;height:80px;display:flex;align-items:center;justify-content:center;font-size:30px;';
      if (HC_THUMBS.has(n)) {
        const im = el('img');
        im.src = HC_THUMBS.get(n);
        im.style.cssText = 'width:80px;height:80px;object-fit:contain;';
        box.appendChild(im);
      } else box.textContent = '🎩';
      const lb = el('div', '', n.replace(/^hat_/, ''));
      lb.style.cssText =
        'font-size:12px;font-weight:700;word-break:break-all;margin-top:2px;text-shadow:0 1px 2px rgba(0,0,0,.7);';
      card.appendChild(box);
      card.appendChild(lb);
      card.onclick = () => {
        HCD[hcPop.target] = n;
        hcClosePicker();
        if (hatWin.isOpen()) hatWin.render();
      };
      grid.appendChild(card);
    });
  }
  function hcOpenPicker(which) {
    if (!hcPop.root) {
      const ov = el('div');
      ov.style.cssText =
        'position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147482000;background:rgba(0,0,0,.45);display:none;';
      ov.onclick = hcClosePicker;
      const root = el('div', 'popup_window popup_lg centered roundme_md');
      root.style.cssText = 'position:fixed;z-index:2147482001;display:none;max-height:92vh;';
      ['keydown', 'keyup', 'keypress'].forEach((ev) => root.addEventListener(ev, (e) => e.stopPropagation()));
      document.body.appendChild(ov);
      document.body.appendChild(root);
      hcPop.root = root;
      hcPop.overlay = ov;
      window.addEventListener(
        'keydown',
        (e) => {
          if (e.key === 'Escape' && hcPop.open) hcClosePicker();
        },
        true,
      );
      hcOnList = () => {
        clearTimeout(hcPop.timer);
        hcPop.timer = setTimeout(hcFillGrid, 250);
      };
    }
    hcPop.target = which;
    hcPop.q = '';
    hcPop.open = true;
    const root = hcPop.root;
    root.textContent = '';
    const close = el('button', 'popup_close clickme roundme_sm');
    close.innerHTML = '<i class="fas fa-times text_white fa-2x"></i>';
    close.onclick = hcClosePicker;
    root.appendChild(close);
    const wrap = el('div', 'friends-popup');
    root.appendChild(wrap);
    wrap.appendChild(el('h1', 'roundme_sm friends-title', t(which === 'a' ? 'hcPickA' : 'hcPickB')));
    const panel = el(
      'div',
      'ss_paddingright_lg ss_paddingtop_lg ss_paddingbottom_lg ss_paddingleft_lg roundme_sm',
    );
    panel.style.cssText = 'background:rgba(0,0,0,.3);margin-top:10px;';
    wrap.appendChild(panel);
    const inp = el('input', 'ss_field');
    inp.type = 'text';
    inp.placeholder = t('hcSearch');
    inp.spellcheck = false;
    inp.style.cssText = 'width:100%;box-sizing:border-box;';
    inp.oninput = () => {
      hcPop.q = inp.value;
      hcFillGrid();
    };
    panel.appendChild(inp);
    const cnt = el('div');
    cnt.style.cssText =
      'margin:8px 0;font-size:13px;font-weight:600;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.7);';
    panel.appendChild(cnt);
    const grid = el('div');
    grid.style.cssText =
      'display:flex;flex-wrap:wrap;gap:8px;max-height:48vh;overflow-y:auto;align-content:flex-start;';
    panel.appendChild(grid);
    hcPop.count = cnt;
    hcPop.grid = grid;
    root.style.display = '';
    hcPop.overlay.style.display = 'block';
    hcFillGrid();
    setTimeout(() => {
      try {
        inp.focus();
      } catch (e) {}
    }, 30);
  }
  // Sombreros: modelo .glb de cada uno (se descarga una vez; ?smmraw=1 evita que se aplique la fusión) para la vista previa 3D
  const HCM = new Map();
  const hcMeshCached = (v) => {
    const e = HCM.get(String(v || '').trim());
    return e && e.r ? e.r : null;
  };
  const hcMeshState = (v) => {
    const e = HCM.get(String(v || '').trim());
    return !e ? '' : e.r ? 'ok' : e.p ? 'load' : 'fail';
  };
  function hcMeshFor(v) {
    const key = String(v || '').trim();
    if (!key) return Promise.resolve(null);
    const old = HCM.get(key);
    if (old) {
      if (old.r) return Promise.resolve(old.r);
      if (old.p) return old.p;
      if (Date.now() - old.t < 20000) return Promise.resolve(null);
    }
    const name = hcNameOf(key);
    let url = hcIsUrl(key)
      ? key
      : HC_URLS.get(name) || (name ? W.location.origin + '/rust/assets/items/' + name + '.glb' : '');
    const e = { r: null, p: null, t: Date.now() };
    HCM.set(key, e);
    if (!url || !stkApi || !stkApi.meshOf) {
      return Promise.resolve(null);
    }
    try {
      url = new URL(url, W.location.href).href;
    } catch (er) {}
    if (!hcIsUrl(key)) url += (url.indexOf('?') > -1 ? '&' : '?') + 'smmraw=1';
    e.p = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.arrayBuffer();
      })
      .then((buf) => {
        e.r = stkApi.meshOf(new Uint8Array(buf));
        return e.r;
      })
      .catch(() => null)
      .then((r) => {
        e.p = null;
        e.t = Date.now();
        return r;
      });
    return e.p;
  }
  const hatWin = createModuleWindow('hatcombo', 'modHat', (body) => {
    const es = settings.lang === 'es';
    const sp = nxSplit(body);
    const chk = (parent, key, label) => {
      const r = el('div', 'sw-row');
      r.appendChild(el('span', '', label));
      r.appendChild(el('div', 'sw-check' + (HCD[key] ? ' on' : '')));
      r.onclick = () => {
        HCD[key] = !HCD[key];
        hatWin.render();
      };
      parent.appendChild(r);
    };
    const P3 = smmPrev('hat', 640, 480),
      info = el('div', 'sw-note');
    const draw = () => {
      if (!P3.pv.ok) {
        info.textContent = t('stkNo3d');
        return;
      }
      const my = ++P3.tok,
        ma = hcMeshCached(HCD.a),
        mb = hcMeshCached(HCD.b),
        parts = [];
      if (ma) parts.push({ mesh: ma.mesh });
      if (mb)
        parts.push({
          mesh: mb.mesh,
          scale: +HCD.scale || 1,
          off: [+HCD.ox || 0, +HCD.oy || 0, +HCD.oz || 0],
        });
      P3.pv.setScene(parts, true);
      const bad = [HCD.a, HCD.b].find((v) => v && hcMeshState(v) === 'fail');
      info.textContent = bad
        ? t('prevFailHat')(hcNameOf(bad) || String(bad))
        : (HCD.a && !ma) || (HCD.b && !mb)
          ? t('prevLoading')
          : '';
      [HCD.a, HCD.b].forEach((v) => {
        if (v && !hcMeshCached(v) && hcMeshState(v) !== 'fail')
          hcMeshFor(v).then((r) => {
            if (r && my === P3.tok) draw();
          });
      });
    };
    // izquierda: vista previa 3D
    if (P3.pv.ok) nxPreview(sp.left, P3, t('prev3d'));
    else sp.left.appendChild(el('div', 'sw-label', t('prev3d')));
    sp.left.appendChild(info);
    draw();
    const bb = el('div', 'sw-btns');
    const sv = el('button', 'sw-btn', t('hcSave'));
    sv.onclick = () => {
      hcSave({
        enabled: !!HCD.enabled,
        test: !!HCD.test,
        hook: true,
        a: String(HCD.a).trim(),
        b: String(HCD.b).trim(),
        ox: HCD.ox,
        oy: HCD.oy,
        oz: HCD.oz,
        scale: HCD.scale,
      });
      W.location.reload();
    };
    const of = el('button', 'sw-btn', t('hcOff'));
    of.onclick = () => {
      const c = hcLoad();
      c.enabled = false;
      c.hook = false;
      hcSave(c);
      W.location.reload();
    };
    bb.appendChild(sv);
    bb.appendChild(of);
    sp.left.appendChild(bb);
    sp.left.appendChild(el('div', 'sw-note', t('hcNote') + ' ' + hcStatus()));
    // derecha: ajustes (secciones desplegables; si crece, la columna se desplaza)
    nxSec(sp.right, 'hc-hats', es ? 'Sombreros' : 'Hats', (b) => {
      chk(b, 'enabled', t('hcEnabled'));
      chk(b, 'test', t('hcTest'));
      b.appendChild(
        el(
          'div',
          'sw-note',
          es
            ? 'Pulsa un recuadro y luego haz clic en un sombrero del inventario.'
            : 'Pick a slot, then click a hat in the inventory.',
        ),
      );
      [
        ['a', t('hcA')],
        ['b', t('hcB')],
      ].forEach(([key, label]) => {
        const r = el('div', 'sw-row');
        const n = hcNameOf(HCD[key]),
          url = HC_THUMBS.get(n) || rcIcons[n.toLowerCase()];
        r.appendChild(el('span', '', label + ': ' + (rcNames[n] || n || '—')));
        if (url) {
          const im = el('img');
          im.src = url;
          im.style.cssText = 'width:36px;height:36px;object-fit:contain;';
          r.appendChild(im);
        }
        if (hcSlot === key) r.style.outline = '2px solid #4a9eff';
        r.onclick = () => {
          hcSlot = key;
          hatWin.render();
        };
        b.appendChild(r);
      });
    });
    nxSec(
      sp.right,
      'hc-pos',
      es ? 'Posición y tamaño del 2.º sombrero' : 'Position and size of the 2nd hat',
      (b) => {
        const gx = el('div', 'nx-hrow');
        [
          ['ox', 'X', -1, 1, 0.005],
          ['oy', 'Y', -1, 1, 0.005],
          ['oz', 'Z', -1, 1, 0.005],
          ['scale', t('hcScale'), 0.1, 3, 0.01],
        ].forEach(([k, l, mn, mx, st]) => {
          const c = el('div');
          c.appendChild(el('div', 'sw-label', l));
          const i = el('input', 'sw-input');
          i.type = 'number';
          i.step = '0.05';
          i.value = HCD[k];
          const r = el('input');
          r.type = 'range';
          r.min = String(mn);
          r.max = String(mx);
          r.step = String(st);
          r.value = String(HCD[k]);
          r.style.cssText = 'width:100%;margin-top:4px;';
          i.oninput = () => {
            HCD[k] = i.value;
            r.value = i.value;
            draw();
          };
          r.oninput = () => {
            HCD[k] = r.value;
            i.value = r.value;
            draw();
          };
          c.appendChild(i);
          c.appendChild(r);
          gx.appendChild(c);
        });
        b.appendChild(gx);
      },
    );
  });
  registerModule({
    id: 'hatcombo',
    category: { id: 'inv', order: 3, label: () => t('catInv') },
    name: () => t('modHat'),
    isOpen: () => hatWin.isOpen(),
    toggle: () => hatWin.toggle(),
  });
  Object.assign(I18N.es, {
    modStamp: 'Cambiar estampa',
    stpId: 'ID de la estampa',
    stpMine: 'La que llevo',
    stpPick: 'Elegir imagen…',
    stpPad: 'Margen transparente',
    stpApply: 'Aplicar y recargar',
    stpActive: 'Cambios activos',
    stpNoRead: 'No pude leer tu estampa; escribe el ID.',
    stpIdBad: 'Escribe el ID de la estampa (solo números).',
    stpNoImg: 'Primero elige una imagen.',
    stpReady: (n) => 'Imagen lista: ' + n,
    stpBadImg: 'No pude leer esa imagen.',
    stpNoSave: 'No se pudo guardar (almacenamiento lleno o bloqueado).',
    stpRemove: 'Quitar y recargar',
    stpStamp: (id) => 'Estampa ' + id,
    stpNote:
      'Solo lo ves tú: los demás jugadores siguen viendo la estampa original. El margen transparente evita la raya vertical en el huevo (si la ves, súbelo). Tras aplicar se recarga la página; la imagen queda guardada en este navegador. La miniatura de la lista del inventario también muestra la imagen nueva.',
  });
  Object.assign(I18N.en, {
    modStamp: 'Swap stamp',
    stpId: 'Stamp ID',
    stpMine: 'Mine',
    stpPick: 'Choose image…',
    stpPad: 'Transparent margin',
    stpApply: 'Apply and reload',
    stpActive: 'Active swaps',
    stpNoRead: 'I couldn’t read your stamp; type the ID.',
    stpIdBad: 'Type the stamp ID (numbers only).',
    stpNoImg: 'Choose an image first.',
    stpReady: (n) => 'Image ready: ' + n,
    stpBadImg: 'I couldn’t read that image.',
    stpNoSave: 'Couldn’t save (storage full or blocked).',
    stpRemove: 'Remove and reload',
    stpStamp: (id) => 'Stamp ' + id,
    stpNote:
      'Only you see it: other players still see the original stamp. The transparent margin prevents the vertical line on the egg (raise it if you see it). The page reloads after applying; the image is saved in this browser. The thumbnail in the inventory list also shows the new image.',
  });
  const STPN = { img: null, pad: 8, id: '', msg: '', err: false };
  const STP_SIZE = 256;
  const stampWin = createModuleWindow('stamp', 'modStamp', (body) => {
    const sp = nxSplit(body);
    let idBox, imgBox;
    const say = (m, err) => {
      STPN.msg = m;
      STPN.err = !!err;
      stampWin.render();
    };
    // ID de la estampa
    const idRow = el('div', 'sw-row static');
    idRow.appendChild(el('span', '', t('stpId')));
    const idIn = el('input', 'sw-input');
    idIn.type = 'text';
    idIn.placeholder = '2002';
    idIn.value = STPN.id;
    idIn.style.cssText = 'width:70px;flex:none;margin:0 6px';
    idIn.oninput = () => {
      STPN.id = idIn.value.trim();
    };
    idRow.appendChild(idIn);
    const mine = el('button', 'sw-btn', t('stpMine'));
    mine.style.flex = 'none';
    mine.onclick = () => {
      const a = mmAcc();
      const id = a && a.stampItem && a.stampItem.id;
      if (id) {
        STPN.id = String(id);
        STPN.msg = '';
        stampWin.render();
      } else say(t('stpNoRead'), true);
    };
    idRow.appendChild(mine);
    if (!STPN.id) {
      const a0 = mmAcc();
      const id0 = a0 && a0.stampItem && a0.stampItem.id;
      if (id0) {
        STPN.id = String(id0);
        idIn.value = STPN.id;
      }
    }
    // elegir imagen
    const file = el('input');
    file.type = 'file';
    file.accept = 'image/*';
    file.style.display = 'none';
    const pickBox = el('div', 'sw-box');
    const pb = el('div', 'sw-btns');
    const pick = el('button', 'sw-btn', t('stpPick'));
    pick.onclick = () => file.click();
    pb.appendChild(pick);
    pickBox.appendChild(pb);
    pickBox.appendChild(file); // margen transparente
    const range = el('div', 'sw-range');
    const head = el('div', 'sw-range-head');
    head.appendChild(el('span', '', t('stpPad')));
    const val = el('b', '', STPN.pad + '%');
    head.appendChild(val);
    const inp = el('input');
    inp.type = 'range';
    inp.min = '0';
    inp.max = '25';
    inp.step = '1';
    inp.value = String(STPN.pad);
    range.appendChild(head);
    range.appendChild(inp);
    // vista previa
    const cv = el('canvas');
    cv.width = cv.height = STP_SIZE;
    cv.style.cssText =
      'display:block;margin:0 auto;width:100%;max-width:220px;aspect-ratio:1;border-radius:6px;background:repeating-conic-gradient(#8a8f98 0% 25%,#6c7179 0% 50%) 50%/16px 16px;';
    sp.left.appendChild(cv);
    const draw = () => {
      const c = cv.getContext('2d');
      c.clearRect(0, 0, STP_SIZE, STP_SIZE);
      const img = STPN.img;
      if (!img) {
        const cur = STP.stamps[STPN.id];
        if (cur) {
          const im = new Image();
          im.onload = () => c.drawImage(im, 0, 0, STP_SIZE, STP_SIZE);
          im.src = cur;
        }
        return;
      }
      const p = STPN.pad / 100,
        box = STP_SIZE * (1 - 2 * p),
        k = Math.min(box / img.width, box / img.height),
        w = img.width * k,
        h = img.height * k;
      c.imageSmoothingEnabled = true;
      c.imageSmoothingQuality = 'high';
      c.drawImage(img, (STP_SIZE - w) / 2, (STP_SIZE - h) / 2, w, h);
      // el borde exterior siempre transparente: así el juego no estira un píxel y no sale la raya en el huevo
      c.clearRect(0, 0, STP_SIZE, 2);
      c.clearRect(0, STP_SIZE - 2, STP_SIZE, 2);
      c.clearRect(0, 0, 2, STP_SIZE);
      c.clearRect(STP_SIZE - 2, 0, 2, STP_SIZE);
    };
    inp.oninput = () => {
      STPN.pad = parseInt(inp.value, 10);
      val.textContent = STPN.pad + '%';
      draw();
    };
    file.onchange = () => {
      const f = file.files && file.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        const im = new Image();
        im.onload = () => {
          STPN.img = im;
          say(t('stpReady')(f.name), false);
        };
        im.onerror = () => say(t('stpBadImg'), true);
        im.src = r.result;
      };
      r.readAsDataURL(f);
    };
    draw();
    // botones debajo de la vista previa, igual que en Recolor de armas
    rcButtons(sp.left, [
      [
        t('rcApply'),
        () => {
          const id = STPN.id.trim();
          if (STPN.img) {
            if (!/^\d+$/.test(id)) return say(t('stpIdBad'), true);
            const old = STP.stamps[id];
            STP.stamps[id] = cv.toDataURL('image/png');
            if (!stpSave()) {
              if (old) STP.stamps[id] = old;
              else delete STP.stamps[id];
              return say(t('stpNoSave'), true);
            }
          }
          W.location.reload();
        },
      ],
      [
        t('rcReset'),
        () => {
          if (STP.stamps[STPN.id]) {
            delete STP.stamps[STPN.id];
            stpSave();
          }
          STPN.img = null;
          STPN.msg = '';
          stampWin.render();
        },
      ],
    ]);
    if (STPN.msg) sp.left.appendChild(el('div', STPN.err ? 'sw-err' : 'sw-note', STPN.msg));
    sp.left.appendChild(el('div', 'sw-note', t('stpNote')));
    nxSec(sp.right, 'stp-id', t('stpId'), (x) => x.appendChild(idRow));
    nxSec(sp.right, 'stp-img', t('stpPick'), (x) => {
      x.appendChild(pickBox);
      x.appendChild(range);
    });
    const ids = Object.keys(STP.stamps);
    if (ids.length)
      nxSec(sp.right, 'stp-act', t('stpActive'), (x) => {
        ids.forEach((id) => {
          const row = el('div', 'sw-row');
          const th = el('img');
          th.src = STP.stamps[id];
          th.style.cssText = 'width:24px;height:24px;border-radius:4px;margin-right:8px;background:#444;';
          row.appendChild(th);
          row.appendChild(el('span', 'sw-snd', t('stpStamp')(id)));
          row.onclick = () => {
            STPN.id = id;
            STPN.img = null;
            STPN.msg = '';
            stampWin.render();
          };
          x.appendChild(row);
        });
      });
  });
  registerModule({
    id: 'stamp',
    category: { id: 'inv', order: 3, label: () => t('catInv') },
    name: () => t('modStamp'),
    isOpen: () => stampWin.isOpen(),
    toggle: () => stampWin.toggle(),
  });
  // ── Pegatinas de armas: ventana (estilo del menú), vista previa 3D y selección con el clic del inventario ──
  Object.assign(I18N.es, {
    modStk: 'Pegatinas de armas',
    stkOn: 'Activadas',
    stkFollow: 'Selección automática',
    stkHint: 'Haz clic en un arma del inventario para elegirla. Solo lo ves tú.',
    stkNone: '— ninguna arma cargada —',
    stkSel: (g, l) => 'Arma: ' + g + (l ? ' (' + l + ')' : ''),
    stkSearching: (l) => 'Buscando el arma de «' + l + '»…',
    stkPickFirst: 'Haz clic en un arma del inventario para empezar.',
    stkNoView: 'Haz clic en un arma del inventario (o equípala) para ver la vista previa.',
    stkNo3d: 'Tu navegador no permite la vista previa 3D.',
    stkViewR: 'Lado derecho',
    stkViewL: 'Lado izquierdo',
    stkViewHint: 'Arrastra para girar · rueda para acercar',
    stkAdd: 'Añadir pegatina',
    stkEmoji: 'Emoji, ej. 😎',
    stkAddBtn: 'Añadir',
    stkFileBtn: 'Imagen…',
    stkDetail: 'Detalle',
    stkLow: 'Bajo (16)',
    stkMid: 'Medio (32)',
    stkHigh: 'Alto (48)',
    stkList: 'Ajustes de las pegatinas',
    stkDel: 'Borrar',
    stkSlX: 'Lado (izq./der.)',
    stkSlY: 'Arriba / abajo',
    stkSlZ: 'Adelante / atrás',
    stkSlRoll: 'Girar imagen',
    stkSlYaw: 'Girar a los lados',
    stkSlPitch: 'Inclinar',
    stkSlSize: 'Tamaño',
    stkNoDet: 'No pude detectar el arma de ese objeto: elígela en la lista.',
    stkMax: (n) => 'Máximo ' + n + ' pegatinas por arma.',
    stkNeedGun: 'Primero elige un arma (clic en el inventario o en la lista).',
    stkAdded: 'Añadida. Ajústala viéndola en la vista previa y recarga para verla en el juego.',
    stkBadImg: 'No pude abrir esa imagen.',
    stkNoSave: 'No se pudo guardar (¿demasiadas imágenes?).',
    stkNote: 'Solo lo ves tú: los demás jugadores no ven las pegatinas. Los cambios se aplican al recargar.',
  });
  Object.assign(I18N.en, {
    modStk: 'Weapon stickers',
    stkOn: 'Enabled',
    stkFollow: 'Auto select',
    stkHint: 'Click a weapon in the inventory to pick it. Only you see it.',
    stkNone: '— no weapon loaded —',
    stkSel: (g, l) => 'Weapon: ' + g + (l ? ' (' + l + ')' : ''),
    stkSearching: (l) => 'Looking for the weapon of “' + l + '”…',
    stkPickFirst: 'Click a weapon in the inventory to start.',
    stkNoView: 'Click a weapon in the inventory (or equip it) to see the preview.',
    stkNo3d: 'Your browser doesn’t support the 3D preview.',
    stkViewR: 'Right side',
    stkViewL: 'Left side',
    stkViewHint: 'Drag to rotate · wheel to zoom',
    stkAdd: 'Add sticker',
    stkEmoji: 'Emoji, e.g. 😎',
    stkAddBtn: 'Add',
    stkFileBtn: 'Image…',
    stkDetail: 'Detail',
    stkLow: 'Low (16)',
    stkMid: 'Medium (32)',
    stkHigh: 'High (48)',
    stkList: 'Sticker settings',
    stkDel: 'Delete',
    stkSlX: 'Side (left/right)',
    stkSlY: 'Up / down',
    stkSlZ: 'Forward / back',
    stkSlRoll: 'Rotate image',
    stkSlYaw: 'Turn sideways',
    stkSlPitch: 'Tilt',
    stkSlSize: 'Size',
    stkNoDet: 'I couldn’t detect that item’s weapon: pick it from the list.',
    stkMax: (n) => 'Maximum ' + n + ' stickers per weapon.',
    stkNeedGun: 'Pick a weapon first (click it in the inventory or in the list).',
    stkAdded: 'Added. Adjust it in the preview and reload to see it in the game.',
    stkBadImg: 'I couldn’t open that image.',
    stkNoSave: 'Couldn’t save (too many images?).',
    stkNote: 'Only you see it: other players don’t see the stickers. Changes apply after reloading.',
  });
  Object.assign(I18N.es, {
    stkPickFile: 'Seleccionar archivo',
    stkNoFile: 'Ningún archivo seleccionado',
    stkNoStk: 'Aún no hay pegatinas para esta arma.',
    stkReload: 'Recargar para aplicar',
    prev3d: 'Vista previa 3D',
    prevLoading: 'Cargando el modelo…',
    prevFailHat: (n) =>
      'No pude cargar el modelo de ' +
      n +
      '. Mira o equipa ese sombrero una vez en el juego y vuelve a abrir esta ventana.',
    prevNoGun: 'Haz clic en el arma (o equípala) para cargar su modelo.',
    prevApplied: 'Se ve con los colores ya aplicados en el juego (recarga una vez para ver los originales).',
  });
  Object.assign(I18N.en, {
    stkPickFile: 'Choose file',
    stkNoFile: 'No file chosen',
    stkNoStk: 'No stickers for this weapon yet.',
    stkReload: 'Reload to apply',
    prev3d: '3D preview',
    prevLoading: 'Loading the model…',
    prevFailHat: (n) =>
      'I couldn’t load the model of ' +
      n +
      '. View or equip that hat once in the game and reopen this window.',
    prevNoGun: 'Click the weapon (or equip it) to load its model.',
    prevApplied: 'Shown with the colors already applied in the game (reload once to see the originals).',
  });
  const stkCss = document.createElement('style');
  stkCss.textContent = ` .smm-win .stk-view { width:100%; display:block; background:#0b0f14; cursor:grab; touch-action:none; }
.stk-win .stk-pro { padding:8px 10px 10px; font-size:12px; font-weight:600; color:#ddd; }
.stk-win .stk-top { display:flex; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:6px; }
.stk-win .stk-chk { display:flex; align-items:center; gap:4px; cursor:pointer; }
.stk-win .stk-chk input { accent-color:#4a9eff; cursor:pointer; margin:0; }
.stk-win .stk-sel, .stk-win .stk-in { background:#141414; color:#ddd; border:1px solid #444; border-radius:2px; font:inherit; font-size:11px; padding:3px 5px; min-width:0; outline:none; }
.stk-win .stk-sel:focus, .stk-win .stk-in:focus { border-color:#4a9eff; }
.stk-win .stk-sel { flex:1; }
.stk-win .stk-gun { color:#4a9eff; margin-bottom:8px; word-break:break-all; font-weight:700; }
.stk-win .stk-cols { display:grid; grid-template-columns:minmax(230px,300px) minmax(0,1fr); gap:10px; align-items:start; }
.stk-win .stk-vw { position:relative; border:1px solid #111; overflow:hidden; background:#0b0f14; }
.stk-win .stk-nv { position:absolute; left:0; right:0; top:0; bottom:0; display:flex; align-items:center; justify-content:center; text-align:center; pointer-events:none; font-size:11px; color:#777; padding:8px; }
.stk-win .stk-btns { display:flex; gap:6px; margin-top:6px; }
.stk-win .stk-b, .nx-split .sw-btn { flex:1; background:#2a2a2a; color:#bbb; border:1px solid #444; border-radius:2px; font:inherit; font-size:10px; font-weight:700; letter-spacing:.5px; text-transform:uppercase; padding:4px 8px; cursor:pointer; }
.stk-win .stk-b:hover { background:#4a9eff; color:#fff; border-color:#4a9eff; }
.stk-win .stk-tiny { font-size:9px; font-weight:600; color:#666; margin-top:3px; }
.stk-win .stk-sep { height:1px; background:#333; margin:10px 0 8px; }
.stk-win .stk-row { display:flex; align-items:center; gap:6px; margin-bottom:6px; }
.stk-win .stk-row .stk-in { flex:1; }
.stk-win .stk-fn { font-size:10px; font-weight:600; color:#888; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; min-width:0; }
.stk-win .stk-msg { margin-top:6px; line-height:1.25; color:#9fd0ff; }
.stk-win .stk-msg.err { color:#ff8a80; }
.stk-win .stk-h { font-size:10px; font-weight:700; color:#4a9eff; letter-spacing:.8px; text-transform:uppercase; margin:2px 0 6px; }
.stk-win .stk-set { border-left:3px solid #4a9eff; background:#181818; padding:6px 8px; max-height:440px; overflow:auto; }
.stk-win .stk-one { padding-bottom:6px; margin-bottom:8px; border-bottom:1px solid #111; }
.stk-win .stk-one:last-child { border-bottom:0; margin-bottom:0; padding-bottom:0; }
.stk-win .stk-one.closed .stk-slw { display:none; }
.stk-win .stk-head { display:flex; align-items:center; gap:8px; margin-bottom:6px; }
.stk-win .stk-thumb { width:26px; height:26px; image-rendering:pixelated; background:#333; flex-shrink:0; border-radius:3px; }
.stk-win .stk-sl { margin-bottom:6px; }
.stk-win .stk-sll { margin-bottom:3px; color:#bbb; }
.stk-win input[type=range], .nx-split input[type=range] { -webkit-appearance:none; appearance:none; width:100%; height:4px; border-radius:2px; background:#333; outline:none; cursor:pointer; }
.stk-win input[type=range]::-webkit-slider-thumb, .nx-split input[type=range]::-webkit-slider-thumb { -webkit-appearance:none; width:13px; height:13px; border-radius:50%; background:#4a9eff; border:2px solid #1b1b1b; }
.stk-win input[type=range]::-moz-range-thumb, .nx-split input[type=range]::-moz-range-thumb { width:11px; height:11px; border-radius:50%; background:#4a9eff; border:2px solid #1b1b1b; }
.stk-win .stk-reload { display:block; width:100%; margin-top:12px; padding:7px; background:#4a9eff; color:#fff; border:0; border-radius:2px; font:inherit; font-size:11px; font-weight:800; letter-spacing:.5px; text-transform:uppercase; cursor:pointer; }
.stk-win .stk-reload:hover { background:#6bb0ff; }
.nx-split { display:grid; grid-template-columns:minmax(230px,300px) minmax(0,1fr); gap:10px; align-items:start; padding:8px 10px 10px; }
.nx-left { display:flex; flex-direction:column; gap:6px; min-width:0; }
.nx-view { border:1px solid #111; overflow:hidden; background:#0b0f14; }
.nx-right { min-width:0; max-height:440px; overflow:auto; border-left:3px solid #4a9eff; background:#181818; padding:2px 8px 8px; }
.nx-right::-webkit-scrollbar, .stk-set::-webkit-scrollbar, .nx-hrow::-webkit-scrollbar { width:4px; height:4px; }
.nx-right::-webkit-scrollbar-thumb, .stk-set::-webkit-scrollbar-thumb, .nx-hrow::-webkit-scrollbar-thumb { background:#4a9eff; }
.nx-sec { border-bottom:1px solid #111; }
.nx-sec-h { display:flex; align-items:center; justify-content:space-between; cursor:pointer; padding:6px 0; font-size:10px; font-weight:700; color:#4a9eff; letter-spacing:.8px; text-transform:uppercase; }
.nx-sec-h:hover { color:#6bb0ff; }
.nx-sec-b { padding:2px 0 8px; }
.nx-sec.closed .nx-sec-b { display:none; }
.nx-hrow { display:flex; gap:8px; overflow-x:auto; padding-bottom:6px; }
.nx-hrow > div { flex:1 0 84px; }
.nx-left .sw-label, .nx-left .sw-note { margin:0; }
@media (max-width:720px) { .nx-split, .stk-win .stk-cols { grid-template-columns:1fr; } }
`;
  (document.head || document.documentElement).appendChild(stkCss);
  const STK_SL = [
    ['x', 'stkSlX', -0.2, 0.2, 0.002],
    ['y', 'stkSlY', -0.2, 0.2, 0.002],
    ['z', 'stkSlZ', -0.4, 0.4, 0.002],
    ['roll', 'stkSlRoll', -180, 180, 1],
    ['yaw', 'stkSlYaw', -180, 180, 1],
    ['pitch', 'stkSlPitch', -90, 90, 1],
    ['size', 'stkSlSize', 0.02, 0.4, 0.005],
  ];
  const stkM4 = {
    mul(a, b) {
      const o = new Float32Array(16);
      for (let c = 0; c < 4; c++)
        for (let r = 0; r < 4; r++) {
          let s = 0;
          for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
          o[c * 4 + r] = s;
        }
      return o;
    },
    persp(f, a, n, z) {
      const k = 1 / Math.tan(f / 2);
      return new Float32Array([
        k / a,
        0,
        0,
        0,
        0,
        k,
        0,
        0,
        0,
        0,
        (z + n) / (n - z),
        -1,
        0,
        0,
        (2 * z * n) / (n - z),
        0,
      ]);
    },
    move: (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]),
    scale: (s) => new Float32Array([s, 0, 0, 0, 0, s, 0, 0, 0, 0, s, 0, 0, 0, 0, 1]),
    rotY(a) {
      const c = Math.cos(a),
        s = Math.sin(a);
      return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]);
    },
    rotX(a) {
      const c = Math.cos(a),
        s = Math.sin(a);
      return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]);
    },
  };
  // Vista previa 3D (WebGL): el arma y las pegatinas, que se puede girar con el ratón
  function stkMakePreview(canvas) {
    const none = { setGun() {}, setStickers() {}, setScene() {}, view() {}, ok: false };
    const gl = canvas.getContext('webgl', { antialias: true });
    if (!gl || !stkApi) return none;
    const shader = (type, code) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, code);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = shader(
      gl.VERTEX_SHADER,
      'attribute vec3 aP;attribute vec3 aN;attribute vec3 aC;uniform mat4 uM;uniform mat3 uR;' +
        'varying vec3 vN;varying vec3 vC;void main(){vN=uR*aN;vC=aC;gl_Position=uM*vec4(aP,1.0);}',
    );
    const fs = shader(
      gl.FRAGMENT_SHADER,
      'precision mediump float;varying vec3 vN;varying vec3 vC;void main(){' +
        'float l=0.45+0.55*max(dot(normalize(vN),normalize(vec3(0.35,0.6,0.8))),0.0);' +
        'gl_FragColor=vec4(pow(vC*l,vec3(0.4545)),1.0);}',
    );
    if (!vs || !fs) return none;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return none;
    gl.useProgram(prog);
    const loc = {
      P: gl.getAttribLocation(prog, 'aP'),
      N: gl.getAttribLocation(prog, 'aN'),
      C: gl.getAttribLocation(prog, 'aC'),
      M: gl.getUniformLocation(prog, 'uM'),
      R: gl.getUniformLocation(prog, 'uR'),
    };
    const mk = () => ({ p: gl.createBuffer(), n: gl.createBuffer(), c: gl.createBuffer(), count: 0 });
    const fill = (b, P, N, C, count) => {
      [
        [b.p, P],
        [b.n, N],
        [b.c, C],
      ].forEach(([buf, arr]) => {
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, arr, gl.DYNAMIC_DRAW);
      });
      b.count = count;
    };
    const gunBuf = mk(),
      stkBuf = mk();
    const cam = { yaw: -Math.PI / 2, pitch: 0.15, dist: 3.2 };
    let bb = null,
      list = [],
      dirty = false,
      queued = false;
    const cache = new WeakMap();
    const cellsFor = (st) => {
      const h = cache.get(st);
      if (h && h.data === st.data && h.n === st.n) return h.cells;
      const cells = stkApi.cellsOf(st);
      cache.set(st, { data: st.data, n: st.n, cells });
      return cells;
    };
    const schedule = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(frame);
      }
    };
    function buildStickers() {
      const items = list.map((st) => [st, cellsFor(st)]);
      const total = items.reduce((s, [, c]) => s + c.length, 0);
      const P = new Float32Array(total * 36),
        N = new Float32Array(total * 36),
        C = new Float32Array(total * 36);
      let o = 0;
      for (const [st, cells] of items)
        for (const [i, j, c] of cells) {
          const q = stkApi.quadOf(st, i, j);
          for (const side of [1, -1]) {
            const nr = stkApi.normalOf(st, side);
            for (const k of side === 1 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) {
              P.set(q[k], o);
              N.set(nr, o);
              C.set(c, o);
              o += 3;
            }
          }
        }
      fill(stkBuf, P, N, C, o / 3);
    }
    function draw(b, cull) {
      if (!b.count) return;
      cull ? gl.enable(gl.CULL_FACE) : gl.disable(gl.CULL_FACE);
      [
        [loc.P, b.p],
        [loc.N, b.n],
        [loc.C, b.c],
      ].forEach(([l, buf]) => {
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.enableVertexAttribArray(l);
        gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 0, 0);
      });
      gl.drawArrays(gl.TRIANGLES, 0, b.count);
    }
    function frame() {
      queued = false;
      if (dirty) {
        dirty = false;
        buildStickers();
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.enable(gl.DEPTH_TEST);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const c = bb ? bb.map((r) => (r[0] + r[1]) / 2) : [0, 0, 0];
      const radius = bb ? Math.max(0.01, 0.5 * Math.hypot(...bb.map((r) => r[1] - r[0]))) : 1;
      const rot = stkM4.mul(stkM4.rotX(cam.pitch), stkM4.rotY(cam.yaw));
      let M = stkM4.mul(stkM4.scale(0.95 / radius), stkM4.move(-c[0], -c[1], -c[2]));
      M = stkM4.mul(rot, M);
      M = stkM4.mul(stkM4.move(0, 0, -cam.dist), M);
      M = stkM4.mul(stkM4.persp(0.7, canvas.width / canvas.height, 0.1, 20), M);
      gl.uniformMatrix4fv(loc.M, false, M);
      gl.uniformMatrix3fv(
        loc.R,
        false,
        new Float32Array([rot[0], rot[1], rot[2], rot[4], rot[5], rot[6], rot[8], rot[9], rot[10]]),
      );
      draw(gunBuf, false);
      draw(stkBuf, true);
    }
    let drag = null;
    canvas.addEventListener('pointerdown', (e) => {
      drag = [e.clientX, e.clientY];
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = 'grabbing';
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drag) return;
      cam.yaw += (e.clientX - drag[0]) * 0.012;
      cam.pitch = Math.max(-1.45, Math.min(1.45, cam.pitch + (e.clientY - drag[1]) * 0.012));
      drag = [e.clientX, e.clientY];
      schedule();
    });
    const end = () => {
      drag = null;
      canvas.style.cursor = 'grab';
    };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    canvas.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        cam.dist = Math.max(1.5, Math.min(8, cam.dist * (e.deltaY > 0 ? 1.1 : 0.9)));
        schedule();
      },
      { passive: false },
    );
    return {
      ok: true,
      setGun(mesh, bbox) {
        bb = bbox || null;
        if (!mesh) {
          gunBuf.count = 0;
          return schedule();
        }
        const m = mesh.idx.length,
          P = new Float32Array(m * 3),
          N = new Float32Array(m * 3),
          C = new Float32Array(m * 3);
        for (let i = 0; i < m; i++) {
          const v = mesh.idx[i] * 3;
          P.set(mesh.pos.subarray(v, v + 3), i * 3);
          N.set(mesh.nor.subarray(v, v + 3), i * 3);
          C.set(mesh.col.subarray(v, v + 3), i * 3);
        }
        fill(gunBuf, P, N, C, m);
        schedule();
      },
      setStickers(l) {
        list = l;
        dirty = true;
        schedule();
      },
      setScene(parts, fitFirst) {
        // parts: [{mesh,scale,off,col}] -> un solo modelo (sombreros, recolor). fitFirst: la cámara se ajusta solo al primero.
        list = [];
        dirty = true;
        let total = 0;
        parts.forEach((p) => {
          total += p.mesh.idx.length;
        });
        if (!total) {
          gunBuf.count = 0;
          bb = null;
          return schedule();
        }
        const P = new Float32Array(total * 3),
          N = new Float32Array(total * 3),
          C = new Float32Array(total * 3);
        const mn = [Infinity, Infinity, Infinity],
          mx = [-Infinity, -Infinity, -Infinity],
          fmn = mn.slice(),
          fmx = mx.slice();
        let o = 0;
        parts.forEach((p, pi) => {
          const m = p.mesh,
            k = p.scale === undefined ? 1 : p.scale,
            off = p.off || [0, 0, 0],
            cc = p.col || m.col;
          for (let i = 0; i < m.idx.length; i++) {
            const v = m.idx[i] * 3;
            for (let a = 0; a < 3; a++) {
              const x = m.pos[v + a] * k + off[a];
              P[o + a] = x;
              N[o + a] = m.nor[v + a];
              C[o + a] = cc[v + a];
              if (x < mn[a]) mn[a] = x;
              if (x > mx[a]) mx[a] = x;
              if (pi === 0) {
                if (x < fmn[a]) fmn[a] = x;
                if (x > fmx[a]) fmx[a] = x;
              }
            }
            o += 3;
          }
        });
        bb =
          fitFirst && isFinite(fmn[0])
            ? [0, 1, 2].map((a) => [fmn[a], fmx[a]])
            : [0, 1, 2].map((a) => [mn[a], mx[a]]);
        fill(gunBuf, P, N, C, total);
        schedule();
      },
      view(yaw) {
        cam.yaw = yaw;
        cam.pitch = 0.15;
        cam.dist = 3.2;
        schedule();
      },
    };
  }
  // Imagen o emoji -> cuadrícula de colores (n x n, RGBA) guardada en texto.
  function stkToGrid(draw, n) {
    const c = document.createElement('canvas');
    c.width = c.height = n;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.imageSmoothingQuality = 'high';
    draw(x, n);
    const d = x.getImageData(0, 0, n, n).data;
    let s = '';
    for (let i = 0; i < d.length; i++) s += String.fromCharCode(d[i]);
    return btoa(s);
  }
  const stkDrawEmoji = (emoji) => (x, n) => {
    const big = document.createElement('canvas');
    big.width = big.height = 160;
    const b = big.getContext('2d');
    b.font = '120px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    b.textAlign = 'center';
    b.textBaseline = 'middle';
    b.fillText(emoji, 80, 88);
    x.drawImage(big, 0, 0, n, n);
  };
  const stkDrawImage = (img) => (x, n) => {
    const k = Math.min(n / img.width, n / img.height);
    x.drawImage(img, (n - img.width * k) / 2, (n - img.height * k) / 2, img.width * k, img.height * k);
  };
  const stkStore = () => {
    try {
      localStorage.setItem(STK_KEY, JSON.stringify(STK_CFG));
      return true;
    } catch (e) {
      STK.msg = t('stkNoSave');
      STK.err = true;
      return false;
    }
  };
  function stkSay(text, err) {
    STK.msg = text;
    STK.err = !!err;
    stkWin.render();
  }
  function stkAdd(draw) {
    const bb = STK.boxes.get(STK.current);
    if (!bb) return stkSay(t('stkNeedGun'), true);
    const mine = STK_CFG.stickers[STK.current] || (STK_CFG.stickers[STK.current] = []);
    if (mine.length >= STK_MAX) return stkSay(t('stkMax')(STK_MAX), true);
    const n = Number(STK.n) || 32;
    mine.push({
      n,
      data: stkToGrid(draw, n),
      x: +(bb[0][1] + 0.003).toFixed(3),
      y: +((bb[1][0] + bb[1][1]) / 2).toFixed(3),
      z: +((bb[2][0] + bb[2][1]) / 2).toFixed(3),
      roll: 0,
      yaw: 0,
      pitch: 0,
      size: 0.1,
    });
    if (stkStore()) stkSay(t('stkAdded'), false);
    else stkSay(STK.msg, true);
  }
  let stkFileEl = null;
  function stkFileInput() {
    if (stkFileEl || !document.body) return stkFileEl;
    stkFileEl = el('input');
    stkFileEl.type = 'file';
    stkFileEl.accept = 'image/*';
    stkFileEl.style.display = 'none';
    stkFileEl.onchange = () => {
      const file = stkFileEl.files && stkFileEl.files[0];
      stkFileEl.value = '';
      if (!file) return;
      STK.fileName = file.name;
      const img = new Image();
      img.onload = () => {
        stkAdd(stkDrawImage(img));
        URL.revokeObjectURL(img.src);
      };
      img.onerror = () => stkSay(t('stkBadImg'), true);
      img.src = URL.createObjectURL(file);
    };
    document.body.appendChild(stkFileEl);
    return stkFileEl;
  }
  const stkFmt = (v) => String(+Number(v).toFixed(3));
  const STKC = new WeakMap();
  const stkWin = createModuleWindow('stickers', 'modStk', (body) => {
    if (body.parentElement) body.parentElement.classList.add('stk-win');
    const o = STK_CFG,
      root = el('div', 'stk-pro');
    body.appendChild(root);
    // fila superior: opciones y arma elegida (se elige haciendo clic en el inventario, o aquí)
    const top = el('div', 'stk-top');
    const chk = (label, on, fn, tip) => {
      const l = el('label', 'stk-chk'),
        c = el('input');
      c.type = 'checkbox';
      c.checked = !!on;
      c.onchange = fn;
      l.appendChild(c);
      l.appendChild(el('span', '', label));
      if (tip) l.title = tip;
      top.appendChild(l);
    };
    chk(t('stkOn'), o.on, () => {
      o.on = !o.on;
      stkStore();
      stkWin.render();
    });
    chk(
      t('stkFollow'),
      STK.follow,
      () => {
        STK.follow = !STK.follow;
        stkWin.render();
      },
      t('stkHint'),
    );
    const sel = el('select', 'stk-sel'),
      guns = [...STK.boxes.keys()].sort();
    if (!guns.length) sel.appendChild(sndOption(t('stkNone'), ''));
    guns.forEach((g) => sel.appendChild(sndOption(rcNames[g] ? rcNames[g] + ' · ' + g : g, g)));
    sel.value = STK.current;
    if (STK.current && sel.value !== STK.current) {
      sel.appendChild(sndOption(STK.current, STK.current));
      sel.value = STK.current;
    }
    sel.onchange = () => {
      const v = sel.value;
      sel.blur();
      if (v) stkPick(v);
    };
    top.appendChild(sel);
    root.appendChild(top);
    root.appendChild(
      el(
        'div',
        'stk-gun',
        stkWaiting()
          ? t('stkSearching')(STK.label)
          : STK.current
            ? t('stkSel')(STK.current, STK.label)
            : t('stkPickFirst'),
      ),
    );
    const cols = el('div', 'stk-cols'),
      left = el('div'),
      right = el('div');
    cols.appendChild(left);
    cols.appendChild(right);
    root.appendChild(cols);
    // izquierda: vista previa 3D (el canvas se crea una vez y se vuelve a colocar en cada repintado de la ventana)
    const vw = el('div', 'stk-vw');
    if (!STK.canvas) {
      STK.canvas = el('canvas', 'stk-view');
      STK.canvas.width = 760;
      STK.canvas.height = 560;
      STK.pv = stkMakePreview(STK.canvas);
    }
    const nv = el('div', 'stk-nv');
    vw.appendChild(STK.canvas);
    vw.appendChild(nv);
    left.appendChild(vw);
    const vb = el('div', 'stk-btns');
    [
      [t('stkViewR'), -Math.PI / 2],
      [t('stkViewL'), Math.PI / 2],
    ].forEach(([l, y]) => {
      const b = el('button', 'stk-b', l);
      b.onclick = () => STK.pv.view(y);
      vb.appendChild(b);
    });
    left.appendChild(vb);
    left.appendChild(el('div', 'stk-tiny', t('stkViewHint')));
    STK.refresh = () => {
      const mesh = STK.meshes.get(STK.current) || null;
      if (mesh !== STK.shown) {
        STK.shown = mesh;
        STK.pv.setGun(mesh, STK.boxes.get(STK.current));
      }
      STK.pv.setStickers(STK_CFG.stickers[STK.current] || []);
      nv.style.display = mesh ? 'none' : 'flex';
      nv.textContent = STK.pv.ok ? t('stkNoView') : t('stkNo3d');
    };
    left.appendChild(el('div', 'stk-sep'));
    // añadir pegatina: emoji o imagen
    const r1 = el('div', 'stk-row'),
      ein = el('input', 'stk-in');
    ein.type = 'text';
    ein.placeholder = t('stkEmoji');
    ein.value = STK.emoji;
    ein.spellcheck = false;
    const goEmoji = () => {
      const v = STK.emoji.trim();
      if (v) stkAdd(stkDrawEmoji(v));
    };
    ein.oninput = () => {
      STK.emoji = ein.value;
    };
    ein.onkeydown = (e) => {
      if (e.key === 'Enter') goEmoji();
    };
    r1.appendChild(el('span', '', t('stkAdd')));
    r1.appendChild(ein);
    left.appendChild(r1);
    const r1b = el('div', 'stk-row'),
      be = el('button', 'stk-b', t('stkAddBtn'));
    be.style.flex = 'none';
    be.onclick = goEmoji;
    r1b.appendChild(be);
    left.appendChild(r1b);
    const r2 = el('div', 'stk-row'),
      bf = el('button', 'stk-b', t('stkPickFile'));
    bf.style.flex = 'none';
    bf.onclick = () => {
      const f = stkFileInput();
      if (f) f.click();
    };
    r2.appendChild(bf);
    r2.appendChild(el('span', 'stk-fn', STK.fileName || t('stkNoFile')));
    left.appendChild(r2);
    const r3 = el('div', 'stk-row'),
      dsel = el('select', 'stk-sel');
    [
      ['16', t('stkLow')],
      ['32', t('stkMid')],
      ['48', t('stkHigh')],
    ].forEach(([v, l]) => dsel.appendChild(sndOption(l, v)));
    dsel.value = STK.n;
    dsel.onchange = () => {
      STK.n = dsel.value;
      dsel.blur();
    };
    dsel.style.flex = 'none';
    r3.appendChild(el('span', '', t('stkDetail')));
    r3.appendChild(dsel);
    left.appendChild(r3);
    if (STK.msg) left.appendChild(el('div', 'stk-msg' + (STK.err ? ' err' : ''), STK.msg));
    // derecha: ajustes de cada pegatina del arma elegida
    right.appendChild(el('div', 'stk-h', t('stkList')));
    const sb = el('div', 'stk-set'),
      list = STK_CFG.stickers[STK.current] || [];
    right.appendChild(sb);
    if (!list.length) sb.appendChild(el('div', 'stk-tiny', t('stkNoStk')));
    list.forEach((st, idx) => {
      const one = el('div', 'stk-one'),
        head = el('div', 'stk-head');
      const th = el('canvas', 'stk-thumb');
      th.width = th.height = st.n;
      try {
        const raw = atob(st.data),
          px = new Uint8ClampedArray(raw.length);
        for (let i = 0; i < raw.length; i++) px[i] = raw.charCodeAt(i);
        th.getContext('2d').putImageData(new ImageData(px, st.n, st.n), 0, 0);
      } catch (e) {}
      const del = el('button', 'stk-b', t('stkDel'));
      del.style.flex = 'none';
      del.onclick = () => {
        list.splice(idx, 1);
        stkStore();
        stkWin.render();
      };
      const closedNow = STKC.has(st) ? STKC.get(st) : list.length > 2 && idx > 0;
      if (closedNow) one.classList.add('closed');
      const tg = el('button', 'stk-b', closedNow ? '▸' : '▾');
      tg.style.flex = 'none';
      tg.title = t('stkSlSize') || '';
      tg.onclick = () => {
        one.classList.toggle('closed');
        const c = one.classList.contains('closed');
        STKC.set(st, c);
        tg.textContent = c ? '▸' : '▾';
      };
      head.appendChild(th);
      head.appendChild(tg);
      head.appendChild(del);
      one.appendChild(head);
      const slw = el('div', 'stk-slw');
      one.appendChild(slw);
      STK_SL.forEach(([k, lk, min, max, step]) => {
        const r = el('div', 'stk-sl');
        r.appendChild(el('div', 'stk-sll', t(lk)));
        const inp = el('input');
        inp.type = 'range';
        inp.min = String(min);
        inp.max = String(max);
        inp.step = String(step);
        inp.value = String(st[k]);
        inp.title = stkFmt(st[k]);
        inp.oninput = () => {
          st[k] = Number(inp.value);
          inp.title = stkFmt(st[k]);
          STK.refresh();
        };
        inp.onchange = () => {
          stkStore();
        };
        r.appendChild(inp);
        slw.appendChild(r);
      });
      sb.appendChild(one);
    });
    const rb = el('button', 'stk-reload', t('stkReload'));
    rb.onclick = () => {
      stkStore();
      W.location.reload();
    };
    root.appendChild(rb);
    root.appendChild(el('div', 'stk-tiny', t('stkNote')));
    STK.refresh();
  });
  // Si estás escribiendo o moviendo un deslizador no se reconstruye la ventana (solo se actualiza la vista previa)
  STK.redraw = () => {
    if (!stkWin.isOpen()) return;
    const a = document.activeElement;
    if (
      a &&
      a.closest &&
      a.closest('.smm-win') &&
      (a.tagName === 'SELECT' || (a.tagName === 'INPUT' && a.type !== 'checkbox'))
    ) {
      STK.refresh();
      return;
    }
    stkWin.render();
  };
  registerModule({
    id: 'stickers',
    category: { id: 'inv', order: 3, label: () => t('catInv') },
    name: () => t('modStk'),
    isOpen: () => stkWin.isOpen(),
    toggle: () => stkWin.toggle(),
  });

  registerModule({
    id: 'miss',
    category: { id: 'inv', order: 3, label: () => t('catInv') },
    name: () => t('modMiss'),
    isOpen: () => missWin.isOpen(),
    toggle: () => missWin.toggle(),
  });
  // ── Estampas cambiadas: la miniatura de la lista del inventario también muestra la imagen nueva (solo la ves tú) ──
  const STPT = { imgs: new Map() };
  function stptImage(id) {
    const url = STP.stamps[id];
    if (!url) return null;
    let e = STPT.imgs.get(id);
    if (!e || e.url !== url) {
      const im = new Image();
      e = { url, im, ready: false, crop: null };
      im.onload = () => {
        try {
          // se recorta el margen transparente para que la miniatura se vea como la original
          const c = document.createElement('canvas');
          c.width = im.naturalWidth;
          c.height = im.naturalHeight;
          const g = c.getContext('2d');
          g.drawImage(im, 0, 0);
          const d = g.getImageData(0, 0, c.width, c.height).data;
          let x0 = c.width,
            y0 = c.height,
            x1 = -1,
            y1 = -1;
          for (let y = 0; y < c.height; y++)
            for (let x = 0; x < c.width; x++)
              if (d[(y * c.width + x) * 4 + 3] > 8) {
                if (x < x0) x0 = x;
                if (x > x1) x1 = x;
                if (y < y0) y0 = y;
                if (y > y1) y1 = y;
              }
          e.crop =
            x1 >= x0
              ? { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 }
              : { x: 0, y: 0, w: c.width, h: c.height };
        } catch (err) {
          e.crop = { x: 0, y: 0, w: im.naturalWidth, h: im.naturalHeight };
        }
        e.ready = true;
      };
      im.src = url;
      STPT.imgs.set(id, e);
    }
    return e.ready ? e : null;
  }
  function stptPaint(cv, e) {
    let g = null;
    try {
      g = cv.getContext('2d');
    } catch (err) {}
    if (g) {
      const w = cv.width,
        h = cv.height,
        c = e.crop,
        k = Math.min((w * 0.86) / c.w, (h * 0.86) / c.h);
      g.clearRect(0, 0, w, h);
      g.drawImage(e.im, c.x, c.y, c.w, c.h, (w - c.w * k) / 2, (h - c.h * k) / 2, c.w * k, c.h * k);
      return;
    }
    // si el canvas del juego no es 2D, se pone la imagen encima
    const par = cv.parentElement;
    if (!par) return;
    let ov = par.querySelector('img.smm-stpt');
    if (!ov) {
      ov = document.createElement('img');
      ov.className = 'smm-stpt';
      ov.draggable = false;
      ov.style.cssText = 'position:absolute;pointer-events:none;object-fit:contain;';
      par.appendChild(ov);
    }
    if (ov.src !== e.url) ov.src = e.url;
    const r = cv.getBoundingClientRect(),
      pr = par.getBoundingClientRect();
    ov.style.left = r.left - pr.left + 'px';
    ov.style.top = r.top - pr.top + 'px';
    ov.style.width = r.width + 'px';
    ov.style.height = r.height + 'px';
  }
  function stptTick() {
    const ids = Object.keys(STP.stamps);
    if (!ids.length || idle()) return;
    const panel = document.querySelector('#equip_panel_right');
    if (!panel || !visibleEl(panel)) return;
    const names = new Map();
    ids.forEach((id) => {
      const it = mmItem(+id),
        n = it && (it.name || it.item_name || it.itemName || it.title);
      if (n) names.set(norm(n), id);
    });
    if (!names.size) return;
    panel.querySelectorAll('#equip_grid .grid-item').forEach((cell) => {
      const id = names.get(norm(infoCellName(cell)));
      if (id == null) return;
      const e = stptImage(id);
      if (!e) return;
      const scopes = [cell];
      const par = cell.parentElement;
      if (par && par.querySelectorAll('.grid-item').length === 1) scopes.push(par);
      let done = false;
      for (const sc of scopes) {
        const cv = sc.querySelector('canvas.equip_icon') || sc.querySelector('canvas');
        if (cv) {
          stptPaint(cv, e);
          done = true;
          break;
        }
      }
      if (!done)
        for (const sc of scopes)
          sc.querySelectorAll('img:not(.smm-stpt)').forEach((im) => {
            if (im.src !== e.url) im.src = e.url;
          });
    });
  }
  setInterval(() => {
    try {
      stptTick();
    } catch (err) {
      log('estampas', err);
    }
  }, 500);
  // ── Skin combos guardados (hasta 5): guardan todo tu equipamiento (sombrero, estampa, granada, cuerpo a cuerpo y armas) y lo aplican con un clic ──
  const SC_KEY = 'smmSkinCombos_v1',
    SC_MAX = 5;
  const SC = { list: [], names: [], msg: '', busy: false };
  const scIds = (s) => {
    const out = [];
    ['hatId', 'stampId', 'grenadeId', 'meleeId'].forEach((k) => out.push(s[k]));
    ['primaryId', 'secondaryId'].forEach((k) =>
      (Array.isArray(s[k]) ? s[k] : []).forEach((v) => out.push(v)),
    );
    return out.filter((v) => typeof v === 'number' && v > 0);
  };
  function scClean(s) {
    if (!s || typeof s !== 'object') return null;
    const one = (v) => (typeof v === 'number' && isFinite(v) ? v : null);
    const arr = (a) => (Array.isArray(a) ? a.slice(0, 40).map(one) : null);
    const o = {
      hatId: one(s.hatId),
      stampId: one(s.stampId),
      grenadeId: one(s.grenadeId),
      meleeId: one(s.meleeId),
    };
    const p = arr(s.primaryId),
      q = arr(s.secondaryId);
    if (p) o.primaryId = p;
    if (q) o.secondaryId = q;
    return o;
  }
  (() => {
    try {
      const r = JSON.parse(localStorage.getItem(SC_KEY) || '[]');
      for (let i = 0; i < SC_MAX; i++) {
        const c = Array.isArray(r) ? r[i] : null;
        const snap = c && scClean(c.snap);
        SC.list[i] = snap
          ? {
              name: String(c.name || '').slice(0, 24),
              snap,
              cls: typeof c.cls === 'number' ? c.cls : null,
              t: +c.t || 0,
              img:
                typeof c.img === 'string' && c.img.indexOf('data:image/') === 0 ? c.img.slice(0, 300000) : '',
            }
          : null;
      }
    } catch (e) {
      for (let i = 0; i < SC_MAX; i++) SC.list[i] = null;
    }
  })();
  const scStore = () => {
    try {
      localStorage.setItem(SC_KEY, JSON.stringify(SC.list));
    } catch (e) {}
  };
  const scNm = (id) => {
    if (id == null) return '—';
    const it = mmItem(id);
    return (it && (it.name || it.item_name || it.itemName || it.title)) || '#' + id;
  };
  function scSummary(c) {
    const s = c.snap,
      cls = c.cls,
      pick = (a) =>
        Array.isArray(a) ? (cls != null && a[cls] !== undefined ? a[cls] : a.find((v) => v != null)) : null;
    return [
      '🎩 ' + scNm(s.hatId),
      '🥚 ' + scNm(s.stampId),
      '💣 ' + scNm(s.grenadeId),
      '🔪 ' + scNm(s.meleeId),
      '🔫 ' + scNm(pick(s.primaryId)),
      '🔫 ' + scNm(pick(s.secondaryId)),
    ].join('  ·  ');
  }
  // ── Vista previa: collage con los iconos de las 6 piezas del combo (se copian de las casillas del inventario) ──
  const SC_ICONS = new Map(); // id de objeto -> canvas con su icono (solo en memoria)
  const scRawName = (id) => {
    const it = mmItem(id);
    return it && (it.name || it.item_name || it.itemName || it.title);
  };
  function scGrabCell(cell) {
    const visible = (o) => {
      const d = o.getContext('2d').getImageData(0, 0, o.width, o.height).data;
      for (let k = 3; k < d.length; k += 32) if (d[k]) return true;
      return false;
    };
    const fromCv = (cv) => {
      try {
        if (!cv || !cv.width || !cv.height) return null;
        const o = document.createElement('canvas');
        o.width = cv.width;
        o.height = cv.height;
        o.getContext('2d').drawImage(cv, 0, 0);
        return visible(o) ? o : null;
      } catch (e) {
        return null;
      }
    };
    const fromImg = (im) => {
      try {
        if (!im || !im.complete || !im.naturalWidth) return null;
        const k = Math.min(1, 256 / Math.max(im.naturalWidth, im.naturalHeight));
        const o = document.createElement('canvas');
        o.width = Math.max(1, Math.round(im.naturalWidth * k));
        o.height = Math.max(1, Math.round(im.naturalHeight * k));
        o.getContext('2d').drawImage(im, 0, 0, o.width, o.height);
        return visible(o) ? o : null;
      } catch (e) {
        return null;
      }
    };
    // sombreros y estampas a veces llevan el icono en el contenedor de la casilla o como <img>
    const scopes = [cell];
    const par = cell.parentElement;
    if (par && par.querySelectorAll('.grid-item').length === 1) scopes.push(par);
    for (const sc of scopes) {
      for (const cv of sc.querySelectorAll('canvas')) {
        const r = fromCv(cv);
        if (r) return r;
      }
    }
    for (const sc of scopes) {
      for (const im of sc.querySelectorAll('img')) {
        const r = fromImg(im);
        if (r) return r;
      }
    }
    return null;
  }
  function scFindCells(panel, id) {
    // misma búsqueda que mmClickItem: por el nombre del tooltip de cada casilla
    const n = scRawName(id);
    if (!n) return [];
    const key = norm(n),
      out = [];
    panel.querySelectorAll('#equip_grid .tool-tip h4').forEach((h) => {
      if (norm(h.textContent) !== key) return;
      const g = h.closest('.grid-item') || (h.closest('.tool-tip') && h.closest('.tool-tip').parentElement);
      if (g && !out.includes(g)) out.push(g);
    });
    return out;
  }
  function scScanGrid(panel, ids, lazy) {
    ids.forEach((id) => {
      if (SC_ICONS.has(id)) return;
      for (const cell of scFindCells(panel, id)) {
        const o = scGrabCell(cell);
        if (o) {
          SC_ICONS.set(id, o);
          return;
        }
        if (lazy) {
          try {
            cell.scrollIntoView({ block: 'nearest', inline: 'nearest' });
          } catch (e) {}
        } // el juego dibuja los iconos solo cuando la casilla se ve
      }
    });
  }
  async function scCapture(snap, cls) {
    const panel = document.querySelector('#equip_panel_right');
    if (!panel || !visibleEl(panel)) return '';
    const pick = (a) =>
      Array.isArray(a) ? (cls != null && a[cls] !== undefined ? a[cls] : a.find((v) => v != null)) : null;
    const slots = [
      ['hatId', snap.hatId],
      ['stampId', snap.stampId],
      ['grenadeId', snap.grenadeId],
      ['meleeId', snap.meleeId],
      ['primaryId', pick(snap.primaryId)],
      ['secondaryId', pick(snap.secondaryId)],
    ];
    const startTab = panel.querySelector('.ico_itemtype.selected:not(.smm-miss-btn)');
    const scrolls = [];
    for (let n = panel.querySelector('#equip_grid'); n && n !== document.documentElement; n = n.parentElement)
      scrolls.push([n, n.scrollTop]);
    try {
      scScanGrid(
        panel,
        slots.map((x) => x[1]).filter((v) => typeof v === 'number'),
      ); // primero lo que ya se ve en la pestaña actual
      for (const [kind, id] of slots) {
        if (typeof id !== 'number' || SC_ICONS.has(id)) continue;
        const tab = panel.querySelector(
          '.ico_itemtype.type-selector-' + MM_TAB[kind] + ':not(.smm-miss-btn)',
        );
        if (!tab) continue;
        tab.click();
        for (let n = 0; n < 12 && !SC_ICONS.has(id); n++) {
          await mmSleep(n ? 150 : 200);
          scScanGrid(panel, [id], true);
        } // hay iconos que tardan en dibujarse o están más abajo en la lista
      }
    } finally {
      if (startTab && startTab.isConnected) {
        startTab.click();
        await mmSleep(120);
      }
      scrolls.forEach(([n, v]) => {
        try {
          n.scrollTop = v;
        } catch (e) {}
      });
    }
    const CW = 96,
      CH = 96,
      cv = document.createElement('canvas');
    cv.width = CW * 3;
    cv.height = CH * 2;
    const g = cv.getContext('2d');
    const bg = g.createLinearGradient(0, 0, 0, cv.height);
    bg.addColorStop(0, '#2d7399');
    bg.addColorStop(1, '#173f58');
    g.fillStyle = bg;
    g.fillRect(0, 0, cv.width, cv.height);
    let any = false;
    slots.forEach(([kind, id], i) => {
      const x = (i % 3) * CW,
        y = Math.floor(i / 3) * CH;
      g.fillStyle = 'rgba(0,0,0,.2)';
      g.fillRect(x + 4, y + 4, CW - 8, CH - 8);
      const ic = typeof id === 'number' ? SC_ICONS.get(id) : null;
      if (!ic) {
        if (typeof id === 'number') {
          g.fillStyle = '#fff';
          g.textAlign = 'center';
          g.font = '34px sans-serif';
          g.fillText(
            {
              hatId: '🎩',
              stampId: '🥚',
              grenadeId: '💣',
              meleeId: '🔪',
              primaryId: '🔫',
              secondaryId: '🔫',
            }[kind] || '🎁',
            x + CW / 2,
            y + 52,
          );
          g.font = 'bold 11px sans-serif';
          const nm = String(scRawName(id) || '').slice(0, 16);
          g.fillText(nm, x + CW / 2, y + 78);
        }
        return;
      }
      any = true;
      const k = Math.min(78 / ic.width, 78 / ic.height);
      g.drawImage(ic, x + (CW - ic.width * k) / 2, y + (CH - ic.height * k) / 2, ic.width * k, ic.height * k);
    });
    return any ? cv.toDataURL('image/jpeg', 0.85) : '';
  }
  async function scSave(i) {
    if (SC.busy) return;
    const s = mmSnapshot(),
      L = mmLoadout();
    if (!s || !L) {
      SC.msg = t('scNoLoadout');
      scRender();
      return;
    }
    const typed = (SC.names[i] != null ? SC.names[i] : SC.list[i] ? SC.list[i].name : '').trim().slice(0, 24);
    const cls = typeof L.classIdx === 'number' ? L.classIdx : null;
    SC.busy = true;
    let img = '';
    try {
      img = await scCapture(s, cls);
    } catch (e) {
      log('combo vista previa', e);
    }
    SC.list[i] = {
      name: typed || t('scSlot') + ' ' + (i + 1),
      snap: s,
      cls,
      t: Date.now(),
      img,
      mine: !MM.on && !W.__smmOwnAll,
    };
    SC.names[i] = undefined;
    scStore();
    SC.busy = false;
    SC.msg = img ? t('scSaved')(i + 1) : t('scSavedNoImg')(i + 1);
    scRender();
  }
  async function scShot(i) {
    const c = SC.list[i];
    if (!c || SC.busy) return;
    SC.busy = true;
    try {
      const img = await scCapture(c.snap, c.cls);
      if (img) {
        c.img = img;
        scStore();
        SC.msg = t('scShotOk')(i + 1);
      } else SC.msg = t('scShotFail');
    } catch (e) {
      log('combo vista previa', e);
      SC.msg = t('scShotFail');
    }
    SC.busy = false;
    scRender();
  }
  function scDelete(i) {
    SC.list[i] = null;
    SC.names[i] = undefined;
    scStore();
    SC.msg = '';
    scWin.render();
  }
  // Selecciona en el inventario el arma base con la que se guardó el combo (mismo orden que las clases del juego)
  const SC_GUNS = ['soldier', 'scrambler', 'ranger', 'rpegg', 'whipper', 'crackshot', 'trihard'];
  async function scPickGun(cls) {
    const name = SC_GUNS[cls];
    if (!name) return;
    const use = Array.from(document.querySelectorAll('svg.weapon_img use')).find(
      (u) =>
        (u.getAttribute('xlink:href') || u.getAttribute('href')) === '#ico-weapon-' + name &&
        visibleEl(u.closest('svg')),
    );
    const svg = use && use.closest('svg');
    if (!svg || svg.classList.contains('weapon_selected')) return;
    svg.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await mmSleep(300);
  }
  // Pregunta al propio juego si el objeto es tuyo (cubre gratuitos o de evento que no salen en el inventario)
  function scGameOwns(id) {
    if (W.__smmOwnAll) return false;
    const a = mmAcc(),
      item = mmItem(id);
    if (!a || !item) return false;
    for (let o = a; o && o !== Object.prototype; o = Object.getPrototypeOf(o)) {
      for (const k of Object.getOwnPropertyNames(o)) {
        try {
          const f = Object.getOwnPropertyDescriptor(o, k).value;
          if (typeof f === 'function' && String(f).indexOf('__smmInv') !== -1) return !!f.call(a, item);
        } catch (e) {
          log('combo inventario', e);
        }
      }
    }
    return false;
  }
  async function scApply(i) {
    const c = SC.list[i];
    if (!c || SC.busy) return;
    SC.busy = true;
    mmShowVeil(settings.lang === 'es' ? 'Aplicando combo…' : 'Applying combo…');
    try {
      await mmPainted();
      // en modo faltantes primero se sale, para que la restauración no deshaga el combo
      if (MM.on) await mmExitCore(false);
      await scPickGun(c.cls);
      const a = mmAcc(),
        L0 = mmLoadout(),
        owned = mmOwned();
      if (!a || !L0) {
        SC.msg = t('scNoLoadout');
        return;
      }
      if (!owned) {
        SC.msg = t('mmTInv');
        return;
      }
      // solo se aplica lo que realmente tienes: lo que no tienes se omite y ese aspecto se queda como está
      const L = mmLoadout();
      if (!L) {
        SC.msg = t('scNoLoadout');
        return;
      }
      let skipped = 0;
      const missed = [];
      const saved = new Set(c.mine ? Object.values(c.snap).flat() : []); // lo llevabas puesto al guardar: es tuyo
      // salvo que se guardara en modo vista previa/faltantes (mine === false), todo lo del combo lo llevabas puesto
      const ok = (id) => typeof id === 'number' && (c.mine !== false || owned.has(id) || scGameOwns(id));
      ['hatId', 'stampId', 'grenadeId', 'meleeId'].forEach((k) => {
        const v = c.snap[k];
        if (v === undefined) return;
        if (ok(v) || (k === 'stampId' && STP.stamps[v]) || (v === null && (k === 'hatId' || k === 'stampId')))
          L[k] = v;
        else if (v !== null && !ok(v)) {
          skipped++;
          missed.push(scNm(v));
        }
      });
      ['primaryId', 'secondaryId'].forEach((k) => {
        if (Array.isArray(c.snap[k]) && Array.isArray(L[k]))
          c.snap[k].forEach((v, j) => {
            if (j >= L[k].length || v == null) return;
            if (ok(v)) L[k][j] = v;
            else {
              skipped++;
              missed.push(scNm(v));
            }
          });
      });
      try {
        if (typeof a.applyLoadoutObject === 'function') a.applyLoadoutObject(L);
      } catch (e) {
        log('combo applyLoadoutObject', e);
      }
      const direct = {
        hatId: 'hatItem',
        stampId: 'stampItem',
        grenadeId: 'grenadeItem',
        meleeId: 'meleeItem',
      };
      const L2 = mmLoadout();
      if (L2)
        Object.keys(direct).forEach((k) => {
          if (L[k] !== undefined && L2[k] !== L[k]) {
            try {
              a[direct[k]] = L[k] == null ? null : mmItem(L[k]);
            } catch (e) {}
          }
        });
      // applyLoadoutObject refresca la pantalla antes de colocar las armas: se vuelve a refrescar después (igual que al salir de faltantes)
      try {
        if (typeof a.setClass === 'function') a.setClass(a.classIdx);
      } catch (e) {
        log('combo setClass', e);
      }
      // todo lo aplicado es tuyo, así que se guarda en tu cuenta (salvo dentro del modo faltantes, que se restaura al salir)
      if (!MM.on) {
        try {
          if (typeof a.syncToServer === 'function') a.syncToServer();
        } catch (e) {
          log('combo syncToServer', e);
        }
      }
      mmFixUi();
      await mmRefreshNow();
      mmFixUi();
      await mmRepaintEgg();
      // igual que al restaurar: pasar por el menú principal y volver, para que el juego olvide lo previsualizado
      await mmRoundTrip();
      mmFixUi();
      SC.msg =
        skipped > 0
          ? t('scAppliedSkip')(c.name, skipped) + ' (' + missed.join(', ') + ')'
          : t('scApplied')(c.name);
      if (LG.toasts) mmToast(SC.msg);
    } catch (e) {
      log('combo', e);
      SC.msg = t('rcFail') + ((e && e.message) || e);
    } finally {
      mmHideVeil();
      SC.busy = false;
      scWin.render();
    }
  }
  // Popup con el mismo estilo que las ventanas del juego (popup_window, friends-title, ss_button…), igual que la ventana de info del objeto
  const scPop = { root: null, overlay: null, open: false };
  function scBtnState() {
    const b = document.getElementById('smm-combo-btn');
    if (b) b.classList.toggle('on', scPop.open);
  }
  function scClose() {
    scPop.open = false;
    if (scPop.root) {
      scPop.root.style.display = 'none';
      scPop.overlay.style.display = 'none';
    }
    scBtnState();
  }
  function scEnsure() {
    if (scPop.root) return;
    const ov = el('div');
    ov.style.cssText =
      'position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147482000;background:rgba(0,0,0,.45);display:none;';
    ov.onclick = scClose;
    const root = el('div', 'popup_window popup_lg centered roundme_md');
    root.style.cssText = 'position:fixed;z-index:2147482001;display:none;max-height:92vh;';
    ['keydown', 'keyup', 'keypress'].forEach((ev) => root.addEventListener(ev, (e) => e.stopPropagation()));
    document.body.appendChild(ov);
    document.body.appendChild(root);
    scPop.root = root;
    scPop.overlay = ov;
    window.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape' && scPop.open) scClose();
      },
      true,
    );
  }
  function scRender() {
    if (!scPop.open || !scPop.root) return;
    const root = scPop.root;
    root.textContent = '';
    const close = el('button', 'popup_close clickme roundme_sm');
    close.innerHTML = '<i class="fas fa-times text_white fa-2x"></i>';
    close.onclick = scClose;
    root.appendChild(close);
    const wrap = el('div', 'friends-popup');
    root.appendChild(wrap);
    wrap.appendChild(el('h1', 'roundme_sm friends-title', '💾 ' + t('modSkinCombos').toUpperCase()));
    const panel = el(
      'div',
      'ss_paddingright_lg ss_paddingtop_lg ss_paddingbottom_lg ss_paddingleft_lg roundme_sm',
    );
    panel.style.cssText = 'background:rgba(0,0,0,.32);margin-top:10px;max-height:60vh;overflow-y:auto;';
    wrap.appendChild(panel);
    const txt = 'text-shadow:0 1px 2px rgba(0,0,0,.65);color:#fff;';
    for (let i = 0; i < SC_MAX; i++) {
      const c = SC.list[i],
        box = el('div', 'roundme_sm');
      box.style.cssText =
        'background:rgba(0,0,0,.28);padding:10px 12px;margin-bottom:10px;display:flex;gap:12px;align-items:stretch;';
      const pv = el('div', 'roundme_sm', c && c.img ? '' : c ? '🖼' : '○');
      pv.style.cssText =
        'flex:0 0 156px;height:104px;align-self:center;background:rgba(0,0,0,.35) center/cover no-repeat;display:flex;align-items:center;justify-content:center;font-size:30px;opacity:' +
        (c ? '1' : '.5') +
        ';';
      if (c && c.img) pv.style.backgroundImage = 'url("' + c.img + '")';
      pv.title = t('scPreview');
      box.appendChild(pv);
      const main = el('div');
      main.style.cssText = 'flex:1;min-width:0;';
      box.appendChild(main);
      const head = el('div');
      head.style.cssText = 'display:flex;align-items:center;gap:10px;';
      const lab = el('h5', 'text_white', t('scSlot') + ' ' + (i + 1));
      lab.style.cssText =
        'margin:0;font-size:15px;font-weight:700;letter-spacing:.4px;white-space:nowrap;' + txt;
      head.appendChild(lab);
      const inp = el('input');
      inp.type = 'text';
      inp.maxLength = 24;
      inp.placeholder = t('scName');
      inp.value = SC.names[i] != null ? SC.names[i] : c ? c.name : '';
      inp.style.cssText =
        'flex:1;min-width:0;padding:6px 10px;font-size:14px;font-weight:700;color:#fff;background:rgba(0,0,0,.35);border:2px solid rgba(255,255,255,.25);border-radius:8px;outline:none;';
      inp.oninput = () => {
        SC.names[i] = inp.value;
      };
      inp.onchange = () => {
        SC.names[i] = inp.value;
        if (SC.list[i]) {
          SC.list[i].name = inp.value.trim().slice(0, 24) || t('scSlot') + ' ' + (i + 1);
          SC.names[i] = undefined;
          scStore();
          scRender();
        }
      };
      head.appendChild(inp);
      main.appendChild(head);
      const sum = el('div', '', c ? scSummary(c) : t('scEmpty'));
      sum.style.cssText =
        'margin:8px 0;font-size:13px;font-weight:600;line-height:1.45;word-break:break-word;opacity:' +
        (c ? '1' : '.75') +
        ';' +
        txt;
      main.appendChild(sum);
      const btns = el('div');
      btns.style.cssText = 'display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;';
      const sv = el('button', 'ss_button btn_yolk bevel_yolk btn_sm', c ? t('scOver') : t('scSave'));
      sv.onclick = () => scSave(i);
      btns.appendChild(sv);
      if (c) {
        const cam = el('button', 'ss_button btn_blue bevel_blue btn_sm', '📷');
        cam.title = t('scShotTitle');
        cam.onclick = () => scShot(i);
        btns.appendChild(cam);
        const use = el('button', 'ss_button btn_green bevel_green btn_sm', t('scUse'));
        use.onclick = () => scApply(i);
        btns.appendChild(use);
        const x = el('button', 'ss_button btn_red bevel_red btn_sm', '✕');
        x.title = t('scDel');
        x.onclick = () => scDelete(i);
        btns.appendChild(x);
      }
      main.appendChild(btns);
      panel.appendChild(box);
    }
    if (SC.msg) {
      const m = el('div', '', SC.msg);
      m.style.cssText = 'margin-top:10px;font-size:14px;font-weight:700;' + txt;
      wrap.appendChild(m);
    }
    const nt = el('div', '', t('scNote'));
    nt.style.cssText = 'margin-top:10px;font-size:12px;font-weight:600;line-height:1.4;opacity:.8;' + txt;
    wrap.appendChild(nt);
  }
  const scWin = {
    isOpen: () => scPop.open,
    open: () => {
      scEnsure();
      scPop.open = true;
      scPop.root.style.display = '';
      scPop.overlay.style.display = 'block';
      scBtnState();
    },
    close: scClose,
    toggle: () => {
      if (scPop.open) scClose();
      else {
        scWin.open();
        scRender();
      }
    },
    render: scRender,
  };
  // Botón 💾 en el inventario: justo debajo del candado de «faltantes» y con su mismo aspecto
  const scStyle = document.createElement('style');
  scStyle.textContent = ` #equip_panel_right .smm-miss-btn.smm-combo-btn::after { content:'💾'; } `;
  (document.head || document.documentElement).appendChild(scStyle);
  function scEnsureButton() {
    const panel = document.querySelector('#equip_panel_right');
    if (!panel) return;
    const icons = panel.querySelectorAll('.ico_itemtype:not(.smm-miss-btn)');
    if (!icons.length) return;
    const first = icons[0],
      parent = first.parentElement;
    let b = document.getElementById('smm-combo-btn');
    if (!b || b.parentElement !== parent) {
      if (b) b.remove();
      b = first.cloneNode(false);
      b.removeAttribute('id');
      b.className = 'ico_itemtype smm-miss-btn smm-combo-btn' + (scPop.open ? ' on' : '');
      b.id = 'smm-combo-btn';
      b.onclick = (e) => {
        e.stopPropagation();
        if (MM.leaving || MM.exiting || MM.cleaning) return;
        if (!MM.on) return scWin.toggle();
        MM.leaving = true;
        mmExit(false).finally(() => {
          MM.leaving = false;
          if (!scPop.open) scWin.toggle();
        });
      };
      parent.appendChild(b);
    }
    b.title = t('scBtnTitle');
    const cs = getComputedStyle(parent);
    if (cs.position === 'static') parent.style.position = 'relative';
    if (cs.overflow !== 'visible') parent.style.overflow = 'visible';
    const pr = parent.getBoundingClientRect(),
      fr = first.getBoundingClientRect();
    b.style.position = 'absolute';
    b.style.margin = '0';
    b.style.width = fr.width + 'px';
    b.style.height = fr.height + 'px';
    b.style.left = fr.left - pr.left - parent.clientLeft - fr.width - 8 + 'px';
    b.style.top = fr.top - pr.top - parent.clientTop + fr.height + 8 + 'px';
  }
  setInterval(() => {
    try {
      scEnsureButton();
    } catch (e) {
      log('combos', e);
    }
  }, 300);
  registerModule({
    id: 'skincombos',
    category: { id: 'inv', order: 3, label: () => t('catInv') },
    name: () => t('modSkinCombos'),
    isOpen: () => scWin.isOpen(),
    toggle: () => scWin.toggle(),
  });
  Object.assign(I18N.es, {
    modSkinCombos: 'Skin combos guardados',
    scSlot: 'Combo',
    scName: 'Nombre del combo',
    scPreview: 'Vista previa',
    scShotTitle: 'Actualizar la vista previa',
    scSavedNoImg: (n) => 'Combo ' + n + ' guardado, pero no pude crear la vista previa. Prueba con 📷.',
    scShotOk: (n) => 'Vista previa del combo ' + n + ' actualizada.',
    scShotFail: 'No pude crear la vista previa: abre el inventario y vuelve a intentarlo.',
    scBtnTitle: 'Skin combos guardados',
    scSave: 'Guardar actual',
    scOver: 'Sobrescribir',
    scUse: 'Aplicar',
    scDel: 'Borrar este combo',
    scEmpty: 'Vacío. Equipa tus skins y pulsa «Guardar actual».',
    scNoLoadout: 'No encontré tu equipamiento actual. Abre el inventario e inténtalo de nuevo.',
    scSaved: (n) => 'Combo ' + n + ' guardado.',
    scApplied: (name) => '«' + name + '» aplicado.',
    scAppliedSkip: (name, n) =>
      '«' +
      name +
      '» aplicado. Omití ' +
      n +
      ' skin(s) que no tienes: esos aspectos se quedaron como estaban.',
    scNote:
      'Cada combo guarda tu sombrero, estampa, granada, cuerpo a cuerpo y las armas de todas las clases (al aplicarlo se selecciona el arma con la que lo guardaste). Al aplicarlo solo se ponen las skins que tienes; las que no tengas se omiten y ese aspecto no cambia.',
  });
  Object.assign(I18N.en, {
    modSkinCombos: 'Saved skin combos',
    scSlot: 'Combo',
    scName: 'Combo name',
    scPreview: 'Preview',
    scShotTitle: 'Update the preview',
    scSavedNoImg: (n) => 'Combo ' + n + ' saved, but I couldn’t build the preview. Try 📷.',
    scShotOk: (n) => 'Preview of combo ' + n + ' updated.',
    scShotFail: 'I couldn’t build the preview: open the inventory and try again.',
    scBtnTitle: 'Saved skin combos',
    scSave: 'Save current',
    scOver: 'Overwrite',
    scUse: 'Apply',
    scDel: 'Delete this combo',
    scEmpty: 'Empty. Equip your skins and press “Save current”.',
    scNoLoadout: 'I couldn’t find your current loadout. Open the inventory and try again.',
    scSaved: (n) => 'Combo ' + n + ' saved.',
    scApplied: (name) => '“' + name + '” applied.',
    scAppliedSkip: (name, n) =>
      '“' + name + '” applied. I skipped ' + n + ' skin(s) you don’t own: those slots stayed as they were.',
    scNote:
      'Each combo saves your hat, stamp, grenade, melee and the weapons of every class (applying it selects the weapon you saved it with). Applying it only equips skins you own; anything you don’t own is skipped and that slot doesn’t change.',
  });
  Object.assign(I18N.es, {
    modEmote: 'Emotes rápidos',
    emOn: 'Activar emotes rápidos',
    emDirect: 'Pulsar la tecla del emote directamente (sin abrir el menú)',
    emMenuKey: 'Tecla del menú',
    emPress: 'pulsa una tecla…',
    emSecs: 'Duración',
    emSlots: 'Emotes (tecla → emoji)',
    emAdd: '＋ Añadir emote',
    emNoH: 'La tecla H está reservada para el menú del script.',
    emMenuTitle: 'Emotes',
    emNote:
      'Se muestra junto a tu nombre en la lista de jugadores y solo lo ves tú: los demás jugadores no lo ven. Con el menú abierto, las teclas no llegan al juego. En modo directo elige teclas que el juego no use (los números cambian de arma).',
  });
  Object.assign(I18N.en, {
    modEmote: 'Quick emotes',
    emOn: 'Enable quick emotes',
    emDirect: 'Press the emote key directly (without opening the menu)',
    emMenuKey: 'Menu key',
    emPress: 'press a key…',
    emSecs: 'Duration',
    emSlots: 'Emotes (key → emoji)',
    emAdd: '＋ Add emote',
    emNoH: 'The H key is reserved for the script menu.',
    emMenuTitle: 'Emotes',
    emNote:
      'It shows next to your name in the player list and only you can see it: other players can’t. While the menu is open, keys don’t reach the game. In direct mode pick keys the game doesn’t use (numbers switch weapons).',
  });
  Object.assign(I18N.es, {
    emChat: 'Enviar el emote también al chat de la partida',
    emChatEnc: 'Enviarlo como código &#…; (recomendado)',
    emChatOk: 'Enviado al chat.',
    emChatFail: 'No se pudo enviar al chat: el juego no aceptó el Enter simulado.',
    emChatNo: 'No encontré el chat (solo funciona dentro de una partida).',
    emNote:
      'El emote aparece a la derecha de tu nombre en la lista de jugadores y solo tú lo ves ahí. Si activas el envío al chat, los demás también ven el emoji en el chat. Con el menú abierto, las teclas no llegan al juego. En modo directo elige teclas que el juego no use (los números cambian de arma).',
  });
  Object.assign(I18N.en, {
    emChat: 'Also send the emote to the match chat',
    emChatEnc: 'Send it as &#…; code (recommended)',
    emChatOk: 'Sent to chat.',
    emChatFail: 'Could not send to chat: the game didn’t accept the simulated Enter.',
    emChatNo: 'Chat not found (only works inside a match).',
    emNote:
      'The emote shows to the right of your name in the player list and only you see it there. If chat sending is on, everyone else also sees the emoji in the chat. While the menu is open, keys don’t reach the game. In direct mode pick keys the game doesn’t use (numbers switch weapons).',
  });
  Object.assign(I18N.es, {
    emChatFmt: 'Formato en el chat',
    emFmtRaw: 'Emoji',
    emFmtEnt: 'Código &#…;',
    emFmtTxt: 'Texto :)',
  });
  Object.assign(I18N.en, {
    emChatFmt: 'Chat format',
    emFmtRaw: 'Emoji',
    emFmtEnt: '&#…; code',
    emFmtTxt: 'Text :)',
  });
  const EM = {
    menuOpen: false,
    panel: null,
    closeT: 0,
    capture: null,
    msg: '',
    sel: 0,
    badge: null,
    float: null,
    cur: null,
  };
  const emStyle = document.createElement('style');
  emStyle.textContent = ` #smm-emote-menu { position:fixed; left:50%; bottom:110px; transform:translateX(-50%); z-index:2147483646; display:none; gap:6px; align-items:stretch; padding:8px 10px; background:rgba(27,27,27,.94); color:#fff; border:1px solid #333; border-radius:12px; box-shadow:0 8px 24px rgba(0,0,0,.5); font:600 12px 'Segoe UI',Arial,sans-serif; user-select:none; } #smm-emote-menu .em-title { align-self:center; color:#888; font-size:10px; letter-spacing:.8px; text-transform:uppercase; margin-right:4px; } #smm-emote-menu .em-slot { display:flex; flex-direction:column; align-items:center; min-width:44px; padding:4px 8px; border-radius:8px; background:#222; cursor:pointer; } #smm-emote-menu .em-slot:hover { background:#2d2d2d; } #smm-emote-menu .em-slot b { font-size:10px; color:#4a9eff; text-transform:uppercase; } #smm-emote-menu .em-slot span { font-size:24px; line-height:1.25; } .smm-emote-badge { display:inline-block; margin-left:6px; font-size:1.3em; line-height:1; vertical-align:middle; animation:smm-em-pop .25s ease-out; -webkit-text-fill-color:initial; color:initial; text-shadow:none; } @keyframes smm-em-pop { from { transform:scale(.3); opacity:0; } to { transform:scale(1); opacity:1; } } #smm-emote-float { position:fixed; left:50%; bottom:150px; transform:translateX(-50%); z-index:2147483646; display:none; font-size:46px; line-height:1; pointer-events:none; filter:drop-shadow(0 2px 4px rgba(0,0,0,.6)); animation:smm-em-pop .25s ease-out; } `;
  (document.head || document.documentElement).appendChild(emStyle);
  const emStyle2 = document.createElement('style');
  emStyle2.textContent = ` #smm-emote-tag { position:fixed; z-index:2147483645; display:none; pointer-events:none; line-height:1; filter:drop-shadow(0 1px 2px rgba(0,0,0,.55)); } .em-grid { display:grid; grid-template-columns:1fr 1fr; } .em-cell { display:flex; align-items:center; gap:6px; padding:5px 10px; border-bottom:1px solid #1e1e1e; } .em-cell:nth-child(odd) { border-right:1px solid #1e1e1e; } .em-cell .sw-input { width:58px; padding:3px 4px; text-align:center; font-size:18px; } .em-cell .sw-btn { flex:1; min-width:0; } `;
  (document.head || document.documentElement).appendChild(emStyle2);
  const emNorm = (k) => (typeof k === 'string' && k.length === 1 ? k.toLowerCase() : k);
  const emLabel = (k) => (!k ? '–' : k.length === 1 ? k.toUpperCase() : k === ' ' ? 'Space' : k);
  function emEnsurePanel() {
    if (EM.panel || !document.body) return;
    EM.panel = el('div');
    EM.panel.id = 'smm-emote-menu';
    document.body.appendChild(EM.panel);
    EM.float = el('div');
    EM.float.id = 'smm-emote-float';
    document.body.appendChild(EM.float);
  }
  function emRenderPanel() {
    emEnsurePanel();
    if (!EM.panel) return;
    EM.panel.innerHTML = '';
    EM.panel.appendChild(el('div', 'em-title', t('emMenuTitle')));
    settings.emote.slots.forEach((s) => {
      if (!s.emoji) return;
      const d = el('div', 'em-slot');
      d.appendChild(el('b', '', emLabel(s.key)));
      d.appendChild(el('span', '', s.emoji));
      d.onclick = () => emFire(s);
      EM.panel.appendChild(d);
    });
  }
  function emSetMenu(v) {
    emEnsurePanel();
    if (!EM.panel) return;
    EM.menuOpen = v;
    clearTimeout(EM.closeT);
    if (v) {
      emRenderPanel();
      EM.panel.style.display = 'flex';
      EM.closeT = setTimeout(() => emSetMenu(false), 8000);
    } else EM.panel.style.display = 'none';
  }
  function emMyNameEl() {
    const o = settings.names,
      myName = nmsOwnName();
    for (const n of nmsQuery(o.nameSel)) {
      if (n.closest('#smm, .smm-win, #cwt-win, #cwt-corner')) continue;
      let me = false;
      try {
        me = !!n.closest(o.meSel);
      } catch (e) {}
      if (!me && myName) me = decodeEntities((n.textContent || '').trim()) === myName;
      if (me) return n;
    }
    return null;
  }
  const EMX_KEY = 'smmEmoteX_v1';
  const EMX = (function () {
    const d = { chat: false, mode: 'raw' };
    try {
      const r = JSON.parse(localStorage.getItem(EMX_KEY));
      if (r && typeof r === 'object') {
        if (typeof r.chat === 'boolean') d.chat = r.chat;
        if (['raw', 'ent', 'text'].indexOf(r.mode) !== -1) d.mode = r.mode;
      }
    } catch (e) {}
    return d;
  })();
  const emxSave = () => {
    try {
      localStorage.setItem(EMX_KEY, JSON.stringify(EMX));
    } catch (e) {}
  };
  // Equivalentes en texto por si el chat no deja pasar emojis
  const EM_TEXT = {
    '🤑': '$_$',
    '💀': 'x_x',
    '👍': '(y)',
    '🤡': ':o)',
    '👀': 'o_o',
    '😀': ':D',
    '😂': 'XD',
    '😎': 'B)',
    '🥳': '\\o/',
    '😈': '>:)',
    '👑': '<|:)',
    '🔥': '(fire)',
    '⭐': '(*)',
    '❤': '<3',
    '🥚': '(egg)',
    '🐔': '(chick)',
    '🐣': '(chick)',
    '🎯': '(+)',
    '💎': '<>',
    '⚡': '(!)',
    '🌈': '(rainbow)',
    '🍀': '(clover)',
    '🎮': '(game)',
    '👻': '(boo)',
    '🤖': '[bot]',
    '🦄': '(unicorn)',
    '🐱': ':3',
    '🍳': '(egg)',
    '🙂': ':)',
  };
  function emChatText(emoji) {
    if (EMX.mode === 'ent') return encodeEmojis(emoji);
    if (EMX.mode === 'text') return EM_TEXT[emoji.replace(/\uFE0F/g, '')] || ':)';
    return emoji;
  }
  function emTag() {
    if (EM.tag || !document.body) return EM.tag;
    EM.tag = el('div');
    EM.tag.id = 'smm-emote-tag';
    document.body.appendChild(EM.tag);
    return EM.tag;
  }
  function emClear() {
    EM.cur = null;
    if (EM.tag) EM.tag.style.display = 'none';
    if (EM.float) EM.float.style.display = 'none';
  }
  function emSetVal(inp, v) {
    try {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(inp, v);
    } catch (e) {
      inp.value = v;
    }
    inp.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function emKey(inp, type) {
    const ev = new KeyboardEvent(type, {
      key: 'Enter',
      code: 'Enter',
      keyCode: 13,
      which: 13,
      bubbles: true,
      cancelable: true,
    });
    ['keyCode', 'which'].forEach((k) => {
      try {
        Object.defineProperty(ev, k, { get: () => 13 });
      } catch (e) {}
    });
    inp.dispatchEvent(ev);
  }
  function emSendChat(emoji) {
    if (!EMX.chat) return;
    const inp = document.getElementById('chatIn');
    if (!inp || getComputedStyle(inp).display === 'none') {
      EM.chatMsg = t('emChatNo');
      if (emoteWin.isOpen()) emoteWin.render();
      return;
    }
    const text = emChatText(emoji);
    try {
      inp.dispatchEvent(new MouseEvent('click', { bubbles: true })); // extern.startChat(event)
      inp.focus();
      emSetVal(inp, text);
      emKey(inp, 'keydown');
      emKey(inp, 'keypress');
      emKey(inp, 'keyup');
      setTimeout(() => {
        if (inp.value === text) {
          try {
            if (W.extern && typeof W.extern.onChatKeyDown === 'function') {
              W.extern.onChatKeyDown({
                key: 'Enter',
                code: 'Enter',
                keyCode: 13,
                which: 13,
                target: inp,
                currentTarget: inp,
                preventDefault() {},
                stopPropagation() {},
              });
            }
          } catch (e) {
            log('chat', e);
          }
        }
        setTimeout(() => {
          if (inp.value === text) {
            EM.chatMsg = t('emChatFail');
            emSetVal(inp, '');
          } else EM.chatMsg = t('emChatOk') + ' «' + text + '»';
          if (document.activeElement === inp) inp.blur(); // extern.stopChat(event)
          if (emoteWin.isOpen()) emoteWin.render();
        }, 120);
      }, 150);
    } catch (e) {
      log('chat', e);
      EM.chatMsg = t('emChatFail');
      if (emoteWin.isOpen()) emoteWin.render();
    }
  }
  function emFire(slot) {
    emSetMenu(false);
    if (!slot || !slot.emoji) return;
    emClear();
    EM.cur = { emoji: slot.emoji, until: Date.now() + settings.emote.secs * 1000 };
    emKeep();
    emSendChat(slot.emoji);
  }
  function emKeep() {
    if (!EM.cur) return;
    if (Date.now() > EM.cur.until) {
      emClear();
      return;
    }
    const n = emMyNameEl();
    const r = n ? n.getBoundingClientRect() : null;
    if (r && r.width > 0 && r.height > 0) {
      // etiqueta flotante, aparte de la caja del nombre, justo a su derecha
      const tag = emTag();
      if (EM.float) EM.float.style.display = 'none';
      if (tag) {
        const fs = Math.max(16, Math.min(34, r.height * 1.2));
        if (tag.textContent !== EM.cur.emoji) tag.textContent = EM.cur.emoji;
        tag.style.fontSize = fs + 'px';
        tag.style.left = Math.min(r.right + 6, window.innerWidth - fs - 6) + 'px';
        tag.style.top = r.top + r.height / 2 - fs / 2 + 'px';
        tag.style.display = 'block';
      }
      return;
    }
    if (EM.tag) EM.tag.style.display = 'none';
    emEnsurePanel();
    if (EM.float) {
      EM.float.textContent = EM.cur.emoji;
      EM.float.style.display = 'block';
    }
  }
  setInterval(() => {
    try {
      emKeep();
    } catch (e) {
      log('emote', e);
    }
  }, 100);
  document.addEventListener(
    'keydown',
    (e) => {
      const o = settings.emote;
      if (EM.capture) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const k = e.key;
        if (['Shift', 'Control', 'Alt', 'Meta', 'CapsLock'].indexOf(k) !== -1) return;
        const cap = EM.capture;
        EM.capture = null;
        EM.msg = '';
        if (k !== 'Escape') {
          if (emNorm(k) === 'h') EM.msg = t('emNoH');
          else if (cap.type === 'menu') o.menuKey = emNorm(k);
          else if (o.slots[cap.i]) o.slots[cap.i].key = emNorm(k);
          saveSettings();
        }
        emoteWin.render();
        return;
      }
      if (!o.on || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
      const tg = e.target;
      if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.isContentEditable)) return;
      const k = emNorm(e.key);
      const stop = () => {
        e.preventDefault();
        e.stopImmediatePropagation();
      };
      if (k === emNorm(o.menuKey)) {
        stop();
        emSetMenu(!EM.menuOpen);
        return;
      }
      if (EM.menuOpen) {
        if (k === 'Escape') {
          stop();
          emSetMenu(false);
          return;
        }
        const s = o.slots.find((x) => x.key && emNorm(x.key) === k);
        if (s) {
          stop();
          emFire(s);
        }
        return;
      }
      if (o.direct) {
        const s = o.slots.find((x) => x.key && emNorm(x.key) === k);
        if (s) {
          stop();
          emFire(s);
        }
      }
    },
    true,
  );
  const emoteWin = createModuleWindow('emote', 'modEmote', (body, A) => {
    const REAL = body;
    if (A) body = document.createElement('div');
    const o = settings.emote;
    const toggleRow = (label, key) => {
      const row = el('div', 'sw-row');
      row.appendChild(el('span', '', label));
      row.appendChild(el('div', 'sw-check' + (o[key] ? ' on' : '')));
      row.onclick = () => {
        o[key] = !o[key];
        saveSettings();
        emoteWin.render();
      };
      return row;
    };
    body.appendChild(toggleRow(t('emOn'), 'on'));
    body.appendChild(toggleRow(t('emDirect'), 'direct'));
    const cRow = el('div', 'sw-row');
    cRow.appendChild(el('span', '', t('emChat')));
    cRow.appendChild(el('div', 'sw-check' + (EMX.chat ? ' on' : '')));
    cRow.onclick = () => {
      EMX.chat = !EMX.chat;
      emxSave();
      emoteWin.render();
    };
    body.appendChild(cRow);
    const fRow = el('div', 'sw-row static');
    fRow.appendChild(el('span', '', t('emChatFmt')));
    const fb = el('div', 'sw-btns');
    fb.style.margin = '0';
    [
      ['raw', t('emFmtRaw')],
      ['ent', t('emFmtEnt')],
      ['text', t('emFmtTxt')],
    ].forEach(([k, label]) => {
      const b = el('button', 'sw-btn' + (EMX.mode === k ? ' on' : ''), label);
      b.onclick = () => {
        EMX.mode = k;
        emxSave();
        emoteWin.render();
      };
      fb.appendChild(b);
    });
    fRow.appendChild(fb);
    body.appendChild(fRow);
    if (EM.chatMsg) body.appendChild(el('div', 'sw-note', EM.chatMsg));
    const mRow = el('div', 'sw-row static');
    mRow.appendChild(el('span', '', t('emMenuKey')));
    const mBtn = el(
      'button',
      'sw-btn',
      EM.capture && EM.capture.type === 'menu' ? t('emPress') : emLabel(o.menuKey),
    );
    mBtn.onclick = () => {
      EM.capture = { type: 'menu' };
      EM.msg = '';
      emoteWin.render();
    };
    mRow.appendChild(mBtn);
    body.appendChild(mRow);
    const range = el('div', 'sw-range');
    const head = el('div', 'sw-range-head');
    head.appendChild(el('span', '', t('emSecs')));
    const val = el('b', '', o.secs + ' s');
    head.appendChild(val);
    const input = el('input');
    input.type = 'range';
    input.min = '1';
    input.max = '8';
    input.step = '1';
    input.value = String(o.secs);
    input.oninput = () => {
      o.secs = parseInt(input.value, 10);
      val.textContent = o.secs + ' s';
    };
    input.onchange = () => saveSettings();
    range.appendChild(head);
    range.appendChild(input);
    body.appendChild(range);
    if (!A) {
      body.appendChild(el('div', 'sw-note', t('emNote')));
      return;
    }
    body = REAL;
    body.appendChild(el('div', 'sw-sec', t('emSlots')));
    const inputs = [];
    const slotGrid = el('div', 'em-grid');
    body.appendChild(slotGrid);
    o.slots.forEach((s, i) => {
      const row = el('div', 'em-cell');
      const kb = el(
        'button',
        'sw-btn',
        EM.capture && EM.capture.type === 'slot' && EM.capture.i === i ? t('emPress') : emLabel(s.key),
      );
      kb.style.minWidth = '0';
      kb.onclick = () => {
        EM.capture = { type: 'slot', i };
        EM.msg = '';
        emoteWin.render();
      };
      const em = el('input', 'sw-input');
      em.type = 'text';
      em.spellcheck = false;
      em.value = s.emoji;
      em.style.cssText = '';
      em.onfocus = () => {
        EM.sel = i;
      };
      em.oninput = () => {
        s.emoji = Array.from(em.value).slice(0, 4).join('');
        saveSettings();
        if (EM.menuOpen) emRenderPanel();
      };
      inputs.push(em);
      const x = el('button', 'sw-x2', '✕');
      x.onclick = () => {
        o.slots.splice(i, 1);
        saveSettings();
        emoteWin.render();
      };
      row.appendChild(em);
      row.appendChild(kb);
      row.appendChild(x);
      slotGrid.appendChild(row);
    });
    const addRow = el('div', 'sw-row static');
    const add = el('button', 'sw-btn', t('emAdd'));
    add.onclick = () => {
      if (o.slots.length >= 9) return;
      const free = '123456789'.split('').find((d) => !o.slots.some((x) => x.key === d)) || '';
      o.slots.push({ key: free, emoji: '🙂' });
      saveSettings();
      emoteWin.render();
    };
    addRow.appendChild(add);
    body.appendChild(addRow);
    const box = el('div', 'sw-box');
    const grid = el('div', 'sw-emos');
    grid.style.marginTop = '0';
    QUICK_EMOJIS.forEach((q) => {
      const b = el('button', 'sw-emo', q);
      b.onclick = () => {
        const i = Math.min(EM.sel, o.slots.length - 1);
        if (i < 0) return;
        o.slots[i].emoji = q;
        if (inputs[i]) inputs[i].value = q;
        saveSettings();
        if (EM.menuOpen) emRenderPanel();
      };
      grid.appendChild(b);
    });
    box.appendChild(grid);
    body.appendChild(box);
    if (EM.msg) body.appendChild(el('div', 'sw-err', EM.msg));
    body.appendChild(el('div', 'sw-note', t('emNote')));
  });
  registerModule({
    id: 'emote',
    category: { id: 'emoji', order: 2, label: () => t('catEmoji') },
    name: () => t('modEmote'),
    isOpen: () => emoteWin.isOpen(),
    toggle: () => emoteWin.toggle(),
  });
  const TH_PARTS = [
    { id: 'win', img: true, rec: '1000×700' },
    { id: 'head' },
    { id: 'box' },
    { id: 'panel', img: true, rec: '800×500' },
    { id: 'btnBlue' },
    { id: 'btnRed' },
    { id: 'btnYolk' },
    { id: 'btnGreen' },
    { id: 'bevel' },
    { id: 'tab' },
    { id: 'nav' },
    { id: 'textBlue' },
    { id: 'textWhite' },
    { id: 'textYellow' },
    { id: 'card' },
    { id: 'invIcon' },
    { id: 'itemBg' },
    { id: 'stat' },
    { id: 'line' },
    { id: 'progress' },
    { id: 'check' },
    { id: 'mediaText' },
    { id: 'shadow' },
    { id: 'scroll' },
    { id: 'app', img: true, rec: '1920×1080' },
    // nuevas (sacadas de temas completos como el de Navidad)
    { id: 'loading', img: true, rec: '1920×1080' },
    { id: 'loadBar' },
    { id: 'field' },
    { id: 'fieldText' },
    { id: 'select' },
    { id: 'checkbox' },
    { id: 'tooltip' },
    { id: 'premium' },
    { id: 'shop' },
    { id: 'eggPack' },
    { id: 'shopText' },
    { id: 'vip' },
    { id: 'chw' },
    { id: 'challenge' },
    { id: 'notify' },
    { id: 'itemMask' },
    { id: 'health' },
    { id: 'healthYolk' },
    { id: 'healthRing' },
    { id: 'crosshair' },
    { id: 'scope' },
    { id: 'slot' },
    { id: 'slotMe' },
    { id: 'slotName' },
    { id: 'chatText' },
    { id: 'chatName' },
    { id: 'pause' },
    { id: 'gameText' },
    { id: 'teamRed' },
    { id: 'teamBlue' },
    { id: 'outline' },
    { id: 'textShadow' },
    { id: 'btnText' },
    { id: 'toggleOn' },
    { id: 'navHover' },
    { id: 'labelText' },
  ];

  // Orden y agrupación de las filas de la ventana
  const TH_GROUPS = [
    ['menus', ['win', 'head', 'box', 'panel', 'notify', 'card', 'app']],
    [
      'buttons',
      ['btnBlue', 'btnRed', 'btnYolk', 'btnGreen', 'bevel', 'btnText', 'toggleOn', 'tab', 'nav', 'navHover'],
    ],
    ['texts', ['textBlue', 'textWhite', 'textYellow', 'mediaText', 'labelText', 'outline', 'textShadow']],
    [
      'inv',
      ['invIcon', 'itemBg', 'itemMask', 'stat', 'premium', 'tooltip', 'shop', 'eggPack', 'shopText', 'vip'],
    ],
    ['chal', ['challenge', 'progress', 'check', 'chw']],
    ['forms', ['field', 'fieldText', 'select', 'checkbox']],
    ['load', ['loading', 'loadBar']],
    [
      'game',
      [
        'health',
        'healthYolk',
        'healthRing',
        'crosshair',
        'scope',
        'slot',
        'slotMe',
        'slotName',
        'chatText',
        'chatName',
        'pause',
        'gameText',
        'teamRed',
        'teamBlue',
      ],
    ],
    ['misc', ['line', 'shadow', 'scroll']],
  ];

  // Color de ejemplo (aproximado) de cada fila de color mientras no se elige nada
  const TH_DEFSW = {
    scroll: '#8a8a8a',
    card: '#1b5a7a',
    invIcon: '#2f8fb5',
    shadow: '#0a3a52',
    itemBg: '#2a7fa3',
    stat: '#1b5a7a',
    line: '#0e4a66',
    progress: '#f5c431',
    check: '#4cc46a',
    mediaText: '#ffffff',
    loading: '#101820',
    loadBar: '#f5c431',
    field: '#0e4a66',
    fieldText: '#ffffff',
    select: '#1b5a7a',
    checkbox: '#ffffff',
    tooltip: '#1b5a7a',
    premium: '#8f8e43',
    shop: '#0a3a52',
    eggPack: '#2f8fb5',
    shopText: '#ffffff',
    vip: '#f5c431',
    chw: '#4cc46a',
    challenge: '#00a8e8',
    notify: '#2f8fb5',
    itemMask: '#bfeaff',
    health: '#2f8fb5',
    healthYolk: '#f5c431',
    healthRing: '#4cc46a',
    crosshair: '#ff3b3b',
    scope: '#ff3b3b',
    slot: '#1b5a7a',
    slotMe: '#2f8fb5',
    slotName: '#ffffff',
    chatText: '#ffffff',
    bevel: '#0e4a66',
    chatName: '#f5c431',
    pause: '#0a3a52',
    gameText: '#f5c431',
    teamRed: '#e04a4a',
    teamBlue: '#4a8fe0',
    outline: '#000000',
    textShadow: '#000000',
    btnText: '#ffffff',
    toggleOn: '#4cc46a',
    navHover: '#ffffff',
    labelText: '#ffffff',
  };

  // Selectores por defecto de las partes con fondo (editables en "Avanzado")
  const TH_SELD = {
    win: '.popup_window, .pause-bg',
    head: '.bg_blue3',
    box: '.bg_blue2',
    panel: '.bg_blue6, .bg_blue5',
    card: '.media-item, .news_item',
    app: '#app',
    loading: '#progress-container',
  };

  // Ajustes extra del tema (guardados aparte para no tocar loadSettings)
  const TX_KEY = 'smmThemeX_v1';
  const TX = (function () {
    const d = { op: {}, fit: 'cover', sel: {}, raw: false, hide: {} };
    try {
      const r = JSON.parse(localStorage.getItem(TX_KEY));
      if (r && typeof r === 'object') {
        if (r.op && typeof r.op === 'object')
          Object.keys(r.op)
            .slice(0, 20)
            .forEach((k) => {
              const v = r.op[k];
              if (/^\w{1,12}$/.test(k) && typeof v === 'number' && v >= 0 && v <= 100)
                d.op[k] = Math.round(v);
            });
        if (['cover', 'contain', 'stretch'].indexOf(r.fit) !== -1) d.fit = r.fit;
        if (r.sel && typeof r.sel === 'object')
          Object.keys(r.sel)
            .slice(0, 20)
            .forEach((k) => {
              if (/^\w{1,12}$/.test(k) && typeof r.sel[k] === 'string') d.sel[k] = r.sel[k].slice(0, 200);
            });
        if (r.hide && typeof r.hide === 'object')
          Object.keys(r.hide)
            .slice(0, 20)
            .forEach((k) => {
              if (/^\w{1,12}$/.test(k) && r.hide[k] === true) d.hide[k] = true;
            });
        if (r.raw === true) d.raw = true;
      }
    } catch (e) {}
    return d;
  })();
  function txSave() {
    try {
      localStorage.setItem(TX_KEY, JSON.stringify(TX));
    } catch (e) {}
  }
  const thSel = (id) => TX.sel[id] || TH_SELD[id] || '';

  const TH_STR = {
    es: {
      mod: 'Custom theme',
      title: 'Custom theme',
      close: 'Cerrar',
      on: 'Tema activado',
      off: 'Tema desactivado',
      presets: 'Temas rápidos',
      original: 'Original',
      reset: 'Restablecer todo',
      png: 'Imagen PNG…',
      rmImg: 'Quitar imagen',
      hideBtn: 'Ocultar',
      showBtn: 'Mostrar',
      rmCol: 'Quitar color',
      big: 'Imagen muy grande (máx. 4 MB).',
      bad: 'No se pudo leer esa imagen.',
      pick: 'Haz clic para elegir el color',
      expName: 'Nombre del tema',
      expDl: 'Descargar como script',
      expCopy: 'Copiar script',
      expEmpty: 'Aún no hay nada que exportar: elige algún color o imagen.',
      expDone: (mb) =>
        'Script descargado (' +
        mb +
        ' MB). Impórtalo en Tampermonkey (Utilidades → Importar) o aquí con «Importar tema».',
      expCopied: 'Script copiado. Pégalo en un script nuevo de Tampermonkey.',
      expFail: 'No se pudo crear el script.',
      fit: 'Ajuste de las imágenes',
      fitCover: 'Cubrir',
      fitContain: 'Contener',
      fitStretch: 'Estirar',
      opac: 'Opacidad de la imagen',
      rec: 'Recomendado',
      imp: 'Importar tema…',
      impPaste: 'Pegar tema',
      impDone: 'Tema importado.',
      impRaw: 'Tema de terceros importado como capa de CSS (no editable). Puedes quitarlo abajo.',
      impFail: 'No se pudo leer ese tema.',
      impUnsafe: 'El tema trae CSS no permitido (enlaces externos o @import).',
      rmRaw: 'Quitar tema importado',
      adv: 'Avanzado',
      selTitle: 'Selectores CSS de cada parte',
      selReset: 'Restablecer selectores',
      detect: 'Detectar clases del juego',
      note: 'Haz clic en el ejemplo de cada fila para elegir el color. Las imágenes se guardan en este navegador. Solo cambia lo que ves tú.',
      parts: {
        win: 'Ventanas',
        head: 'Encabezados de ventana',
        box: 'Cajas interiores',
        panel: 'Paneles',
        btnBlue: 'Botones azules',
        btnRed: 'Botones rojos',
        btnYolk: 'Botones amarillos',
        btnGreen: 'Botones verdes',
        bevel: 'Botones y pestañas: borde y sombra',
        tab: 'Pestañas (grandes y pequeñas)',
        nav: 'Barra de navegación',
        textBlue: 'Texto azul',
        card: 'Tarjetas de noticias',
        textWhite: 'Texto blanco y títulos',
        textYellow: 'Texto amarillo',
        invIcon: 'Inventario: iconos y selectores (incluye el candado de faltantes)',
        itemBg: 'Inventario: casillas de objetos',
        stat: 'Estadísticas: filas',
        line: 'Contornos y bordes',
        progress: 'Desafíos: barra de progreso',
        check: 'Desafíos: marca de reclamado',
        mediaText: 'Textos de desafíos, noticias, Twitch y videos',
        shadow: 'Sombras',
        scroll: 'Barras de desplazamiento',
        app: 'Fondo de todos los menús',
        loading: 'Pantalla de carga: fondo',
        loadBar: 'Pantalla de carga: barra',
        field: 'Campos de texto: fondo',
        fieldText: 'Campos de texto: letras',
        select: 'Listas desplegables',
        checkbox: 'Casillas de ajustes (marca y borde)',
        tooltip: 'Globos de ayuda y consejos de carga',
        premium: 'Objetos premium (casilla y cinta)',
        shop: 'Tienda: paquetes y premium',
        eggPack: 'Tienda: paquetes de huevos',
        shopText: 'Tienda: texto de paquetes',
        vip: 'Icono VIP',
        chw: 'Chicken Winner: barra',
        challenge: 'Desafíos: filas',
        notify: 'Notificaciones y premios: recuadro interior',
        itemMask: 'Inventario: degradado inferior (brillo)',
        health: 'Vida: fondo',
        healthYolk: 'Vida: yema',
        healthRing: 'Vida: aro del escudo',
        crosshair: 'Mirilla',
        scope: 'Mirilla del francotirador',
        slot: 'Marcador: filas',
        slotMe: 'Marcador: tu fila',
        slotName: 'Marcador: nombres',
        chatText: 'Chat: mensajes',
        chatName: 'Chat: nombres',
        pause: 'Pausa: paneles',
        gameText: 'Mensajes de partida (texto)',
        teamRed: 'Marcador de equipos: rojo',
        teamBlue: 'Marcador de equipos: azul',
        outline: 'Contorno del texto',
        textShadow: 'Sombra del texto',
        btnText: 'Texto de botones',
        toggleOn: 'Botón activado',
        navHover: 'Barra: seleccionado / encima',
        labelText: 'Textos de ajustes y avisos',
      },
      groups: {
        menus: 'Menús y fondos',
        buttons: 'Botones y pestañas',
        texts: 'Textos',
        inv: 'Inventario y tienda',
        chal: 'Desafíos y Chicken Winner',
        forms: 'Campos y ajustes',
        load: 'Pantalla de carga',
        game: 'En partida',
        misc: 'Contornos, sombras y barras',
      },
    },
    en: {
      mod: 'Custom theme',
      title: 'Custom theme',
      close: 'Close',
      on: 'Theme on',
      off: 'Theme off',
      presets: 'Quick themes',
      original: 'Original',
      reset: 'Reset everything',
      png: 'PNG image…',
      rmImg: 'Remove image',
      hideBtn: 'Hide',
      showBtn: 'Show',
      rmCol: 'Remove color',
      big: 'Image too big (max 4 MB).',
      bad: 'Could not read that image.',
      pick: 'Click to pick the color',
      expName: 'Theme name',
      expDl: 'Download as script',
      expCopy: 'Copy script',
      expEmpty: 'Nothing to export yet: pick a color or an image first.',
      expDone: (mb) =>
        'Script downloaded (' +
        mb +
        ' MB). Import it in Tampermonkey (Utilities → Import) or here with “Import theme”.',
      expCopied: 'Script copied. Paste it into a new Tampermonkey script.',
      expFail: 'Could not create the script.',
      fit: 'Image fit',
      fitCover: 'Cover',
      fitContain: 'Contain',
      fitStretch: 'Stretch',
      opac: 'Image opacity',
      rec: 'Recommended',
      imp: 'Import theme…',
      impPaste: 'Paste theme',
      impDone: 'Theme imported.',
      impRaw: 'Third-party theme imported as a CSS layer (not editable). You can remove it below.',
      impFail: 'Could not read that theme.',
      impUnsafe: 'The theme has disallowed CSS (external links or @import).',
      rmRaw: 'Remove imported theme',
      adv: 'Advanced',
      selTitle: 'CSS selectors for each part',
      selReset: 'Reset selectors',
      detect: 'Detect game classes',
      note: 'Click the example in each row to pick its color. Images are stored in this browser. Only changes what you see.',
      parts: {
        win: 'Windows',
        head: 'Window headers',
        box: 'Inner boxes',
        panel: 'Panels',
        btnBlue: 'Blue buttons',
        btnRed: 'Red buttons',
        btnYolk: 'Yellow buttons',
        btnGreen: 'Green buttons',
        bevel: 'Buttons & tabs: edge and shadow',
        tab: 'Tabs (big and small)',
        nav: 'Navigation bar',
        textBlue: 'Blue text',
        card: 'News cards',
        textWhite: 'White text & titles',
        textYellow: 'Yellow text',
        invIcon: 'Inventory: icons & selectors (includes the missing-items lock)',
        itemBg: 'Inventory: item slots',
        stat: 'Stats: rows',
        line: 'Outlines & borders',
        progress: 'Challenges: progress bar',
        check: 'Challenges: claimed mark',
        mediaText: 'Challenge, news, Twitch & video text',
        shadow: 'Shadows',
        scroll: 'Scrollbars',
        app: 'Background of all menus',
        loading: 'Loading screen: background',
        loadBar: 'Loading screen: bar',
        field: 'Text fields: background',
        fieldText: 'Text fields: text',
        select: 'Dropdowns',
        checkbox: 'Setting checkboxes (tick & outline)',
        tooltip: 'Tooltips & loading tips',
        premium: 'Premium items (slot & banner)',
        shop: 'Shop: bundles & premium',
        eggPack: 'Shop: egg packs',
        shopText: 'Shop: bundle text',
        vip: 'VIP icon',
        chw: 'Chicken Winner: bar',
        challenge: 'Challenges: rows',
        notify: 'Notifications & rewards: inner panel',
        itemMask: 'Inventory: bottom fade (glow)',
        health: 'Health: background',
        healthYolk: 'Health: yolk',
        healthRing: 'Health: shield ring',
        crosshair: 'Crosshair',
        scope: 'Sniper scope',
        slot: 'Leaderboard: rows',
        slotMe: 'Leaderboard: your row',
        slotName: 'Leaderboard: names',
        chatText: 'Chat: messages',
        chatName: 'Chat: names',
        pause: 'Pause: panels',
        gameText: 'In-game messages (text)',
        teamRed: 'Team score: red',
        teamBlue: 'Team score: blue',
        outline: 'Text outline',
        textShadow: 'Text shadow',
        btnText: 'Button text',
        toggleOn: 'Toggled-on button',
        navHover: 'Nav bar: selected / hover',
        labelText: 'Settings & notice text',
      },
      groups: {
        menus: 'Menus & backgrounds',
        buttons: 'Buttons & tabs',
        texts: 'Text',
        inv: 'Inventory & shop',
        chal: 'Challenges & Chicken Winner',
        forms: 'Fields & settings',
        load: 'Loading screen',
        game: 'In game',
        misc: 'Outlines, shadows & bars',
      },
    },
  };
  const thS = () => TH_STR[settings.lang] || TH_STR.en;
  const TH = {
    urls: {},
    msg: '',
    ok: false,
    fileEl: null,
    impEl: null,
    pendingPart: '',
    rawCss: '',
    diag: '',
    adv: false,
    closed: {},
  };

  // ---------- colores ----------
  const thHex2rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const thMix = (h, to, a) =>
    '#' +
    thHex2rgb(h)
      .map((v, i) =>
        Math.round(v + (to[i] - v) * a)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('');
  function thHsl(h, s, l) {
    s /= 100;
    l /= 100;
    const k = (n) => (n + h / 30) % 12,
      a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return (
      '#' +
      [f(0), f(8), f(4)]
        .map((x) =>
          Math.round(x * 255)
            .toString(16)
            .padStart(2, '0'),
        )
        .join('')
    );
  }
  const thPalette = (h) => ({
    win: thHsl(h, 72, 42),
    head: thHsl(h, 68, 30),
    box: thHsl(h, 66, 24),
    panel: thHsl(h, 45, 52),
    btnBlue: thHsl(h, 75, 48),
    tab: thHsl(h, 75, 48),
    nav: thHsl(h, 72, 38),
    textBlue: thHsl(h, 70, 28),
    scroll: thHsl(h, 60, 45),
    btnRed: thHsl(h, 70, 32),
    btnYolk: thHsl(h, 85, 58),
    btnGreen: thHsl(h, 65, 40),
    textWhite: thHsl(h, 100, 97),
    textYellow: thHsl(h, 100, 80),
    card: thHsl(h, 55, 32),
    invIcon: thHsl(h, 60, 45),
    itemBg: thHsl(h, 55, 34),
    stat: thHsl(h, 55, 33),
    line: thHsl(h, 60, 55),
    progress: thHsl(h, 85, 58),
    check: thHsl(h, 65, 40),
    mediaText: thHsl(h, 100, 97),
    shadow: thHsl(h, 75, 10),
    app: thHsl(h, 60, 35),
    loading: thHsl(h, 45, 14),
    loadBar: thHsl(h, 85, 55),
    field: thHsl(h, 50, 14),
    fieldText: thHsl(h, 100, 92),
    select: thHsl(h, 50, 20),
    checkbox: thHsl(h, 85, 62),
    tooltip: thHsl(h, 70, 32),
    premium: thHsl(h, 70, 40),
    shop: thHsl(h, 60, 24),
    eggPack: thHsl(h, 70, 40),
    shopText: thHsl(h, 100, 88),
    vip: thHsl(h, 75, 50),
    chw: thHsl(h, 65, 40),
    challenge: thHsl(h, 85, 45),
    notify: thHsl(h, 70, 42),
    health: thHsl(h, 60, 38),
    healthYolk: thHsl(h, 80, 52),
    healthRing: thHsl(h, 70, 45),
    crosshair: thHsl(h, 90, 55),
    scope: thHsl(h, 90, 55),
    slot: thHsl(h, 55, 24),
    slotMe: thHsl(h, 65, 36),
    slotName: thHsl(h, 100, 82),
    chatText: thHsl(h, 100, 96),
    chatName: thHsl(h, 100, 82),
    pause: thHsl(h, 50, 18),
    gameText: thHsl(h, 100, 82),
    toggleOn: thHsl(h, 70, 32),
    navHover: thHsl(h, 100, 88),
    labelText: thHsl(h, 100, 96),
    itemMask: thHsl(h, 60, 35),
    textShadow: thHsl(h, 75, 10),
    btnText: thHsl(h, 100, 97),
    outline: thHsl(h, 75, 8),
    bevel: thHsl(h, 70, 20),
  });
  function thRgbToHex(rgb) {
    const m = String(rgb).match(/rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)(?:[ ,/]+([\d.]+))?/);
    if (!m || (m[4] !== undefined && parseFloat(m[4]) === 0)) return null;
    return '#' + [m[1], m[2], m[3]].map((x) => parseInt(x, 10).toString(16).padStart(2, '0')).join('');
  }

  const thLum = (h) => {
    const [r, g, b] = thHex2rgb(h).map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const thInk = (h) => (thLum(h) > 0.45 ? '#1a1a1a' : '#ffffff'); // letras legibles sobre un color
  const thRgba = (h, a) => 'rgba(' + thHex2rgb(h).join(',') + ',' + a + ')';
  const thItemSel = (c) =>
    '.grid-item:not(.morestuff):not(.soldout)' +
    (c.premium ? ':not(.is-premium)' : '') +
    ':not(#notificationPopup *)'; // las casillas premium tienen su propio color
  const thWhiteSel = (c) =>
    '.text_white,.equip-title,.main-menu-button' + (c.navHover ? ':not(.current-screen):not(:hover)' : '');

  // ---------- CSS del tema ----------
  // "html body" sube la especificidad para ganarle a las reglas del juego
  const thPre = (sel) =>
    String(sel)
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => 'html body ' + s)
      .join(',');
  function thBgValue(id, gradient, urls) {
    const c = settings.theme.colors,
      im = urls || TH.urls;
    const fit =
      {
        cover: 'center/cover no-repeat',
        contain: 'center/contain no-repeat',
        stretch: 'center/100% 100% no-repeat',
      }[TX.fit] || 'center/cover no-repeat';
    if (im[id]) {
      const base = c[id] || (id === 'app' ? '#1192bc' : '#101820');
      const op = (TX.op[id] === undefined ? 100 : TX.op[id]) / 100;
      let veil = '';
      if (op < 1) {
        const rgb = thHex2rgb(base).join(','),
          a = (1 - op).toFixed(2);
        veil = 'linear-gradient(rgba(' + rgb + ',' + a + '),rgba(' + rgb + ',' + a + ')),';
      }
      return veil + 'url("' + im[id] + '") ' + fit + ' ' + base;
    }
    if (c[id])
      return gradient ? 'linear-gradient(' + thMix(c[id], [255, 255, 255], 0.14) + ',' + c[id] + ')' : c[id];
    return '';
  }
  // Repite cada regla del juego que dibuja sombras o contornos, cambiando solo su color por el del tema
  function thGameEdges(c) {
    if (!c.shadow && !c.line) return '';
    const COLOR = /rgba?\([^()]*\)|#[0-9a-f]{3,8}\b|(?<![-\w])black(?![-\w])/gi;
    const paint = (val, hex) =>
      val.replace(COLOR, (m) => {
        const a = /^rgba\((?:[^,]+,){3}\s*([\d.]+)\s*\)$/i.exec(m);
        return a ? (+a[1] === 0 ? m : thRgba(hex, a[1])) : hex;
      });
    const split = (sel) => {
      const out = [];
      let d = 0,
        cur = '';
      for (const ch of sel) {
        if (ch === '(') d++;
        if (ch === ')') d--;
        if (ch === ',' && !d) {
          out.push(cur.trim());
          cur = '';
        } else cur += ch;
      }
      out.push(cur.trim());
      return out;
    };
    const walk = (rules) => {
      let css = '';
      for (const r of rules) {
        if (r.media && r.cssRules) {
          const inner = walk(r.cssRules);
          if (inner) css += '@media ' + r.media.mediaText + '{' + inner + '}';
          continue;
        }
        const sel = r.selectorText;
        if (!sel || /smm|cwt|^html[ :]/.test(sel)) continue;
        let body = '';
        const put = (prop, hex) => {
          const v = r.style.getPropertyValue(prop);
          if (!v || !hex) return;
          const n = paint(v, hex);
          if (n !== v) body += prop + ':' + n + ' !important;';
        };
        if (!(c.bevel && sel.indexOf('bevel_') !== -1)) put('box-shadow', c.shadow);
        put('text-shadow', c.textShadow || c.shadow);
        put('filter', /drop-shadow/.test(r.style.filter) ? c.shadow : '');
        [
          'outline-color',
          'border-top-color',
          'border-right-color',
          'border-bottom-color',
          'border-left-color',
        ].forEach((p) => put(p, c.line));
        if (body)
          css +=
            split(sel)
              .map((x) => (/^(html|:root)/.test(x) ? x : 'html body ' + x))
              .join(',') +
            '{' +
            body +
            '}';
      }
      return css;
    };
    let css = '';
    for (const sh of document.styleSheets) {
      try {
        css += walk(sh.cssRules);
      } catch (e) {}
    } // las hojas de otros dominios no se pueden leer
    return css;
  }
  function themeCss(urls, force) {
    const o = settings.theme;
    if (!o.on && !force) return '';
    const c = o.colors,
      im = urls || TH.urls;
    let css = '';
    const bg = (id, gradient) => {
      const sel = thPre(thSel(id));
      if (!sel) return;
      const v = thBgValue(id, gradient, im);
      if (v) css += sel + '{background:' + v + ' !important}';
    };
    bg('win', true);
    bg('head');
    bg('box');
    bg('panel');
    bg('card');
    bg('app');
    bg('loading');
    const btn = (id, key) => {
      if (!c[id]) return;
      const d = thMix(c[id], [0, 0, 0], 0.38);
      const ex = key === 'blue' ? ',.notification-content .ss_button:not([class*="btn_"])' : '';
      css +=
        thPre('[class*="btn_' + key + '"]' + ex) +
        '{background:' +
        c[id] +
        ' !important}' +
        thPre('[class*="bevel_' + key + '"]' + ex) +
        '{box-shadow:0 .22em 0 ' +
        d +
        ',0 .34em .55em rgba(0,0,0,.28) !important;border-color:' +
        d +
        ' !important}' +
        thPre('[class*="btn_' + key + '"]:hover') +
        '{filter:brightness(1.07)}';
    };
    btn('btnBlue', 'blue');
    btn('btnRed', 'red');
    btn('btnYolk', 'yolk');
    btn('btnGreen', 'green');
    if (c.tab) {
      const d = thMix(c.tab, [0, 0, 0], 0.38);
      css +=
        thPre('.ss_bigtab,.ss_smtab') +
        '{background:' +
        c.tab +
        ' !important;box-shadow:0 .22em 0 ' +
        d +
        ',0 .34em .55em rgba(0,0,0,.28) !important;border-color:' +
        d +
        ' !important}' +
        thPre('.ss_smtab.selected') +
        '{background:' +
        thMix(c.tab, [255, 255, 255], 0.22) +
        ' !important}';
    }
    if (c.nav)
      css +=
        thPre('.main-nav-item-bg') +
        '{fill:' +
        c.nav +
        ' !important;stroke:' +
        thMix(c.nav, [0, 0, 0], 0.38) +
        ' !important}';
    if (c.textBlue) css += thPre('[class*="text_blue"]') + '{color:' + c.textBlue + ' !important}';
    if (c.textWhite) css += thPre(thWhiteSel(c)) + '{color:' + c.textWhite + ' !important}';
    if (c.textYellow)
      css +=
        thPre('[class*="text_yellow"],.text_yolk,.text_gold') + '{color:' + c.textYellow + ' !important}';
    if (c.invIcon)
      css +=
        thPre('.ico_itemtype,.weapon_img,.egg-color-select') +
        '{background:' +
        c.invIcon +
        ' !important}' +
        thPre('.ico_itemtype.selected,.weapon_selected,.smm-miss-btn.on') +
        '{background:' +
        thMix(c.invIcon, [255, 255, 255], 0.22) +
        ' !important}';
    if (c.itemBg) css += thPre('#equip_grid ' + thItemSel(c)) + '{background:' + c.itemBg + ' !important}';
    if (c.stat) css += thPre('.stat-wrapper .stat > div') + '{background:' + c.stat + ' !important}';
    if (c.progress)
      css += thPre('.player-challenge-single-progress-bar') + '{background:' + c.progress + ' !important}';
    if (c.check)
      css +=
        thPre('.player-challenge-single-action-claimed') +
        '{background:' +
        c.check +
        ' !important}' +
        thPre('.checkmark-wrap') +
        '{background:linear-gradient(135deg,' +
        c.check +
        ' 50%,transparent 50%) !important}' + // solo el triángulo de la esquina, no el cuadro entero
        thPre('.checkmark-wrap::before,.checkmark-wrap::after') +
        '{display:none !important}'; // el triángulo original del juego
    if (c.mediaText)
      css +=
        thPre(
          '.media-item p,.news_item p,.ytube-item p,.stream_name,.stream_viewers,.player-challenge-single-reward',
        ) +
        '{color:' +
        c.mediaText +
        ' !important}';
    if (c.line)
      css +=
        thPre(
          '[class*="border-blue"],.popup_window,.box_dark,.grid-item,.option-box,.btn_dropdown,.ss_select,.select-box-wrap,.single-egg-store-item,.media-tabs-wrapper,.player-challenges-aside,.ico_itemtype,.weapon_img',
        ) +
        '{border-color:' +
        c.line +
        ' !important;outline-color:' +
        c.line +
        ' !important}' +
        thPre('.ico_itemtype.selected,.weapon_selected') +
        '{border-color:' +
        thMix(c.line, [255, 255, 255], 0.3) +
        ' !important}';
    {
      const shPath = c.shadow || (c.nav ? thMix(c.nav, [0, 0, 0], 0.3) : '');
      if (shPath)
        css +=
          thPre('.main-menu-button svg:not(.menu-icon) path:not(.main-nav-item-bg)') +
          '{fill:' +
          shPath +
          ' !important}';
      if (c.shadow) {
        const rgb = thHex2rgb(c.shadow).join(','),
          col = 'rgba(' + rgb + ',.6)';
        css +=
          'html:root{--smm-shadow:' +
          rgb +
          '}' +
          thPre(
            '.common-box-shadow,.popup_window,.box_dark,.option-box,.btn_dropdown,.ss_select,.select-box-wrap,.media-tabs-wrapper,.single-egg-store-item',
          ) +
          '{box-shadow:0 .25em .8em ' +
          col +
          ' !important}' +
          thPre('.shadow-filter') +
          '{filter:drop-shadow(0 .1em .25em ' +
          col +
          ') !important}' +
          thPre('.shadow_blue4,.shadow_bluebig5,[class*="text-shadow-"]:not(.text-shadow-none)') +
          '{text-shadow:.08em .08em .15em ' +
          col +
          ' !important}';
      }
      if (c.bevel)
        css +=
          'html:root{--smm-bevel:' +
          c.bevel +
          '}' +
          thPre('[class*="bevel_"][class*="bevel_"],.ss_bigtab.ss_bigtab,.ss_smtab.ss_smtab') +
          '{box-shadow:0 .22em 0 ' +
          c.bevel +
          ',0 .34em .55em rgba(0,0,0,.28) !important;border-color:' +
          c.bevel +
          ' !important}';
    }
    if (c.scroll) {
      const th = c.scroll,
        tr = thMix(c.scroll, [0, 0, 0], 0.55);
      css +=
        'html body *::-webkit-scrollbar-thumb{background:' +
        th +
        ' !important;border-radius:8px !important}' +
        'html body *::-webkit-scrollbar-thumb:hover{background:' +
        thMix(th, [255, 255, 255], 0.2) +
        ' !important}' +
        'html body *::-webkit-scrollbar-track{background:' +
        tr +
        ' !important}' +
        'html body *{scrollbar-color:' +
        th +
        ' ' +
        tr +
        ' !important}';
    }
    // ---- extras: carga, formularios, tienda y partida (los que traen los temas completos, p. ej. el de Navidad) ----
    {
      const P = thPre,
        lt = (h, a) => thMix(h, [255, 255, 255], a),
        dk = (h, a) => thMix(h, [0, 0, 0], a);
      // pantalla de carga
      if (thBgValue('loading', false, im))
        css +=
          P('#progress-container > div:not(#progress-outer)') +
          '{background-color:transparent !important}' +
          P('#progress-container') +
          '{position:fixed !important;inset:0 !important;width:100% !important;height:100% !important}';
      if (c.loadBar)
        css +=
          P('#progress-outer,.loading-progress-outer') +
          '{background:' +
          dk(c.loadBar, 0.7) +
          ' !important}' +
          P('#progress-outer > div,#progressBar,.loading-progress-bar') +
          '{background:linear-gradient(90deg,' +
          c.loadBar +
          ',' +
          lt(c.loadBar, 0.35) +
          ') !important}';
      // campos, listas y casillas
      if (c.field)
        css +=
          P('.ss_field,.firebaseui-input') +
          '{background:' +
          c.field +
          ' !important;border-color:' +
          lt(c.field, 0.3) +
          ' !important}';
      if (c.fieldText)
        css +=
          P('.ss_field,.firebaseui-input') +
          '{color:' +
          c.fieldText +
          ' !important}' +
          P('.ss_field::placeholder,.firebaseui-input::placeholder') +
          '{color:' +
          thRgba(c.fieldText, 0.6) +
          ' !important}';
      if (c.select)
        css +=
          P('.ss_select,.ss_select option,.select-box-wrap') +
          '{background:' +
          c.select +
          ' !important;color:' +
          thInk(c.select) +
          ' !important}';
      if (c.checkbox)
        css +=
          P('.ss_checkbox .checkmark:after') +
          '{border-color:' +
          c.checkbox +
          ' !important}' +
          P('.checkmark') +
          '{box-shadow:inset 0 0 0 .15em ' +
          c.checkbox +
          ' !important}';
      // globos de ayuda (nombre de objeto, consejos de carga)
      if (c.tooltip) {
        const d = dk(c.tooltip, 0.45);
        css +=
          P('.tool-tip--bubble,.tool-tip-text,.spinner-tips.tipMsg') +
          '{background:linear-gradient(' +
          c.tooltip +
          ',' +
          d +
          ') !important;border:.12em solid ' +
          lt(c.tooltip, 0.35) +
          ' !important;color:' +
          thInk(c.tooltip) +
          ' !important}' +
          P('.tool-tip--bubble::after,.tool-tip-text::after') +
          '{border-right-color:' +
          d +
          ' !important;border-top-color:' +
          d +
          ' !important}' +
          P('.spinner-tips.tipMsg::after') +
          '{border-top-color:' +
          d +
          ' !important}';
      }
      // inventario y tienda
      if (c.premium)
        css +=
          P('#equip_grid .grid-item.is-premium') +
          '{background:linear-gradient(135deg,' +
          lt(c.premium, 0.18) +
          ',' +
          dk(c.premium, 0.3) +
          ') !important}' +
          P('.is-premium .equip-item-banner') +
          '{background:' +
          lt(c.premium, 0.25) +
          ' !important;color:' +
          thInk(lt(c.premium, 0.25)) +
          ' !important}';
      if (c.shop)
        css +=
          'html:root{--ss-premium-dark-green:' +
          c.shop +
          ' !important;--ss-premium-gradient:linear-gradient(to right bottom,' +
          c.shop +
          ',' +
          dk(c.shop, 0.3) +
          ') !important;--bundle-color:' +
          c.shop +
          ' !important}' +
          P('.single-egg-store-item.single-egg-store-item-is-bundle') +
          '{background-image:linear-gradient(' +
          lt(c.shop, 0.14) +
          ',' +
          c.shop +
          ') !important}';
      if (c.eggPack) {
        const g = (b) =>
          'linear-gradient(146deg,' + lt(b, 0.18) + ' 0%,' + b + ' 55%,' + dk(b, 0.25) + ' 100%)';
        css +=
          'html:root{--egg-pack-small-bg:' +
          g(dk(c.eggPack, 0.2)) +
          ' !important;--egg-pack-md-bg:' +
          g(c.eggPack) +
          ' !important;--egg-pack-lg-bg:' +
          g(lt(c.eggPack, 0.2)) +
          ' !important}';
      }
      if (c.shopText) css += 'html:root{--bundle-text-color:' + c.shopText + ' !important}';
      if (c.vip)
        css += P('#ico-vip,#ico-vip *') + '{fill:' + c.vip + ' !important;color:' + c.vip + ' !important}';
      if (c.chw)
        css +=
          P('.chw-progress-bar-inner,.chw-progress-bar-inner-popup') +
          '{background:' +
          c.chw +
          ' !important}' +
          P('.chw-progress-bar-wrap,.chw-progress-bar-wrap-popup') +
          '{background-color:' +
          thRgba(dk(c.chw, 0.75), 0.7) +
          ' !important;border-color:' +
          lt(c.chw, 0.3) +
          ' !important}' +
          P(
            '.chw-progress-bar-wrap-complete .chw-progress-bar-inner,.chw-progress-bar-wrap:hover .chw-ready.chw-progress-bar-inner',
          ) +
          '{background:' +
          lt(c.chw, 0.25) +
          ' !important}';
      if (c.notify)
        css +=
          P('.notify-group') +
          '{overflow:hidden !important;background-clip:padding-box !important;box-sizing:border-box !important;background:linear-gradient(180deg,' +
          c.notify +
          ',' +
          lt(c.notify, 0.45) +
          ') !important;border-color:' +
          dk(c.notify, 0.45) +
          ' !important}';
      // degradado/brillo que difumina el final de la lista del inventario (se puede ocultar o teñir)
      if (TX.hide.itemMask) css += P('#item_mask') + '{display:none !important}';
      else if (c.itemMask)
        css +=
          P('#item_mask') +
          '{background:linear-gradient(to bottom,' +
          thRgba(c.itemMask, 0) +
          ',' +
          c.itemMask +
          ') !important}';
      if (c.challenge)
        css +=
          P('.player-challenge-single') +
          '{background:' +
          c.challenge +
          ' !important;border-color:' +
          dk(c.challenge, 0.25) +
          ' !important}';
      // en partida: vida, mirilla, marcador, chat, pausa, mensajes
      if (c.health)
        css +=
          P('#healthContainer') +
          '{background:' +
          c.health +
          ' !important;box-shadow:0 0 0 3px ' +
          dk(c.health, 0.7) +
          ' !important}';
      if (c.healthYolk) css += P('.healthYolk') + '{fill:' + c.healthYolk + ' !important}';
      if (c.healthRing) css += P('.healthBar-hardBoiled') + '{stroke:' + c.healthRing + ' !important}';
      if (c.crosshair)
        css +=
          P('.crosshair,.crosshair.normal') +
          '{background:' +
          c.crosshair +
          ' !important;border-color:' +
          dk(c.crosshair, 0.75) +
          ' !important}' +
          P('#reticleDot') +
          '{background:' +
          c.crosshair +
          ' !important}';
      if (c.scope) {
        const s1 = c.scope,
          d = dk(s1, 0.55),
          v = thRgba(dk(s1, 0.93), 0.96);
        const SC =
          'html body :is([id*="scope" i],[class*="scope" i]):not(input,button,label,[class^="smm"],[id^="smm"])';
        const ring =
          'radial-gradient(circle at 50% 50%,transparent 0 43vmin,#000 43.2vmin 44.6vmin,transparent 44.8vmin)';
        css +=
          SC +
          '{background:radial-gradient(circle at 50% 50%,' +
          s1 +
          ' 0 .4vmin,' +
          d +
          ' .4vmin .7vmin,transparent .75vmin),' +
          'linear-gradient(' +
          s1 +
          ',' +
          s1 +
          ') 50% 50%/.18vmin 90vmin no-repeat,linear-gradient(' +
          s1 +
          ',' +
          s1 +
          ') 50% 50%/90vmin .18vmin no-repeat,' +
          'linear-gradient(' +
          d +
          ',' +
          d +
          ') 50% 50%/.42vmin 90vmin no-repeat,linear-gradient(' +
          d +
          ',' +
          d +
          ') 50% 50%/90vmin .42vmin no-repeat,' +
          'radial-gradient(circle at 50% 50%,transparent 0 44vmin,' +
          v +
          ' 44.4vmin) !important;border:0 !important}' +
          SC +
          '::after{content:"";position:absolute;inset:0;pointer-events:none;background:' +
          s1 +
          ';-webkit-mask:' +
          ring +
          ';mask:' +
          ring +
          '}';
      }
      // sin !important a propósito: así los colores de equipo del juego siguen ganando en los modos por equipos
      if (c.slot) css += P('.playerSlot') + '{background-color:' + thRgba(c.slot, 0.8) + '}';
      if (c.slotMe)
        css += P('.playerSlot-player-is-me') + '{background-color:' + thRgba(c.slotMe, 0.85) + '}';
      if (c.slotName) css += P('.playerSlot--name') + '{color:' + c.slotName + ' !important}';
      if (c.chatText) css += P('.chat,#chatIn,.chat-item') + '{color:' + c.chatText + ' !important}';
      if (c.chatName)
        css += P('.chat-player-name,.chat-pinned-item') + '{color:' + c.chatName + ' !important}';
      if (c.pause)
        css +=
          P('.is-paused .pause-ui-element') +
          '{background-color:' +
          thRgba(c.pause, 0.6) +
          ' !important;border-color:' +
          lt(c.pause, 0.35) +
          ' !important}';
      if (c.gameText)
        css +=
          P('#bigMessageCaption,.egg-breaker-msg,#inGameUI .title,#kill-death-box h2,#kill-death-box h3') +
          '{color:' +
          c.gameText +
          ' !important}' +
          P('.egg-breaker-icon') +
          '{fill:' +
          c.gameText +
          ' !important}';
      if (c.teamRed) css += P('.teamScore.red i') + '{color:' + c.teamRed + ' !important}';
      if (c.teamBlue) css += P('.teamScore.blue i') + '{color:' + c.teamBlue + ' !important}';
      // texto en general y botones (sin contorno en las letras: deformaba la fuente del juego)
      if (c.textShadow)
        css +=
          'html:root{--ss-text-shadow-1:.1em .1em 0 ' +
          thRgba(c.textShadow, 0.8) +
          ' !important}' +
          P('.shadow_blue4') +
          '{text-shadow:var(--ss-space-xs) var(--ss-space-xs) ' +
          c.textShadow +
          ' !important}';
      if (c.labelText)
        css +=
          P(
            '.label,.ss_keybind,.changelog_content,#feedback_panel p,#feedback_panel li,.load_message,.spinner-tips.LoadingMsgs p',
          ) +
          '{color:' +
          c.labelText +
          ' !important}';
      if (c.btnText) css += P('.ss_button:not([class*="btn_yolk"])') + '{color:' + c.btnText + ' !important}';
      if (c.toggleOn)
        css +=
          P('.btn_toggleon') +
          '{background:' +
          c.toggleOn +
          ' !important;border-color:' +
          lt(c.toggleOn, 0.25) +
          ' !important;color:' +
          thInk(c.toggleOn) +
          ' !important}';
      if (c.navHover)
        css +=
          P('.main-menu-button.current-screen,.main-menu-button:hover') +
          '{color:' +
          c.navHover +
          ' !important}' +
          P('.main-menu-button.current-screen .menu-icon,.main-menu-button:hover .menu-icon') +
          '{fill:' +
          c.navHover +
          ' !important}' +
          P('.main-menu-button:hover .main-nav-item-bg,.current-screen .main-nav-item-bg') +
          '{stroke:' +
          c.navHover +
          ' !important}';
    }
    if (!force) css += thGameEdges(c);
    // el selector de modo de juego lleva el mismo borde que los botones de su panel
    {
      const edge = c.bevel || (c.btnBlue ? thMix(c.btnBlue, [0, 0, 0], 0.38) : c.line);
      if (edge)
        css +=
          thPre('.btn_game_mode.btn_game_mode,.btn_game_mode .option-box') +
          '{border-color:' +
          edge +
          ' !important;outline-color:' +
          edge +
          ' !important}';
    }
    // los textos con .common-box-shadow (h4 de cabeceras…) dibujaban una caja oscura detrás de las letras al cambiar el color
    css +=
      thPre(
        'h1.common-box-shadow,h2.common-box-shadow,h3.common-box-shadow,h4.common-box-shadow,h5.common-box-shadow,h6.common-box-shadow,p.common-box-shadow,span.common-box-shadow',
      ) + '{box-shadow:none !important}';
    return css;
  }
  // Pintado en línea (style="... !important"): le gana a cualquier regla del juego, sin importar su especificidad
  const THP = new Set();
  // Las casillas que el juego deja SIN fondo (p. ej. el objeto ganado en un premio) no se pintan
  const thGameHasBg = (e) => {
    if (e.__smmIB === undefined) {
      try {
        const cs = getComputedStyle(e);
        e.__smmIB =
          cs.backgroundImage !== 'none' || !/^(rgba\(0, 0, 0, 0\)|transparent)$/.test(cs.backgroundColor);
      } catch (x) {
        e.__smmIB = true;
      }
    }
    return e.__smmIB;
  };
  const thQuery = (sel) => {
    try {
      return Array.from(document.querySelectorAll(sel));
    } catch (e) {
      return [];
    }
  };
  function thPaint() {
    if (!document.body) return;
    const o = settings.theme,
      want = new Map();
    const add = (e, p, v) => {
      if (e.closest('#smm, #cwt-win, #cwt-corner, .smm-win')) return;
      const m = want.get(e) || {};
      m[p] = v;
      want.set(e, m);
    };
    if (o.on) {
      ['head', 'box', 'panel', 'card'].forEach((id) => {
        const v = thBgValue(id, false);
        if (v) thQuery(thSel(id)).forEach((e) => add(e, 'background', v));
      });
      if (o.colors.textBlue)
        thQuery('[class*="text_blue"]').forEach((e) => add(e, 'color', o.colors.textBlue));
      if (o.colors.textWhite)
        thQuery('.text_white,.equip-title' + (o.colors.navHover ? '' : ',.main-menu-button')).forEach((e) =>
          add(e, 'color', o.colors.textWhite),
        );
      if (o.colors.textYellow)
        thQuery('[class*="text_yellow"],.text_yolk,.text_gold').forEach((e) =>
          add(e, 'color', o.colors.textYellow),
        );
      if (o.colors.itemBg)
        thQuery(thItemSel(o.colors)).forEach((e) => {
          if (thGameHasBg(e)) add(e, 'background', o.colors.itemBg);
        });
      // casillas que el juego deja sin fondo (objeto ganado, Chick'n Winner): sin sombra ni borde, el objeto queda limpio sobre el fondo
      thQuery('.grid-item').forEach((e) => {
        if (!thGameHasBg(e)) {
          add(e, 'box-shadow', 'none');
          add(e, 'border-color', 'transparent');
        }
      });
      if (o.colors.stat)
        thQuery('.stat-wrapper .stat > div').forEach((e) => add(e, 'background', o.colors.stat));
      if (o.colors.progress)
        thQuery('.player-challenge-single-progress-bar').forEach((e) =>
          add(e, 'background', o.colors.progress),
        );
      if (o.colors.check) {
        thQuery('.player-challenge-single-action-claimed').forEach((e) =>
          add(e, 'background', o.colors.check),
        );
        thQuery('.checkmark-wrap').forEach((e) =>
          add(e, 'background', 'linear-gradient(135deg,' + o.colors.check + ' 50%,transparent 50%)'),
        );
      }
      if (o.colors.mediaText)
        thQuery(
          '.media-item p,.news_item p,.ytube-item p,.stream_name,.stream_viewers,.player-challenge-single-reward',
        ).forEach((e) => add(e, 'color', o.colors.mediaText));
      if (o.colors.invIcon)
        thQuery('.ico_itemtype,.weapon_img,.egg-color-select').forEach((e) =>
          add(
            e,
            'background',
            e.classList.contains('selected') ||
              e.classList.contains('weapon_selected') ||
              e.classList.contains('on')
              ? thMix(o.colors.invIcon, [255, 255, 255], 0.22)
              : o.colors.invIcon,
          ),
        );
      if (o.colors.tab)
        thQuery('.ss_smtab').forEach((e) =>
          add(
            e,
            'background',
            e.classList.contains('selected') ? thMix(o.colors.tab, [255, 255, 255], 0.22) : o.colors.tab,
          ),
        );
      if (o.colors.card)
        thQuery(thSel('card')).forEach((e) =>
          add(e, 'border-color', thMix(o.colors.card, [255, 255, 255], 0.25)),
        );
    }
    THP.forEach((e) => {
      const w = want.get(e);
      if (!e.isConnected) {
        THP.delete(e);
        return;
      }
      (e.__smmP || []).forEach((p) => {
        if (!w || !(p in w)) {
          e.style.removeProperty(p);
          if (p === 'background' || p === 'box-shadow') e.__smmIB = undefined;
        }
      });
      if (!w) THP.delete(e);
    });
    want.forEach((m, e) => {
      Object.keys(m).forEach((p) => {
        if (e.style.getPropertyValue(p) !== m[p] || e.style.getPropertyPriority(p) !== 'important')
          e.style.setProperty(p, m[p], 'important');
      });
      e.__smmP = Object.keys(m);
      THP.add(e);
    });
  }
  setInterval(() => {
    try {
      if (!idle()) thPaint();
    } catch (e) {
      log('tema pintado', e);
    }
  }, 500);
  let thStyleEl = null,
    thRawEl = null;
  function applyTheme() {
    if (!thStyleEl) {
      thStyleEl = document.createElement('style');
      thStyleEl.id = 'smm-theme-style';
      (document.head || document.documentElement).appendChild(thStyleEl);
    }
    if (!thRawEl) {
      thRawEl = document.createElement('style');
      thRawEl.id = 'smm-theme-raw';
      (document.head || document.documentElement).appendChild(thRawEl);
    }
    thStyleEl.textContent = themeCss();
    // los temas importados tampoco cambian la letra del juego
    thRawEl.textContent =
      settings.theme.on && TX.raw
        ? TH.rawCss
            .replace(/@font-face\s*\{[^}]*\}/gi, '')
            .replace(/([;{\s])(?:font-family|font|-webkit-text-stroke(?:-width|-color)?)\s*:[^;}]*;?/gi, '$1')
        : '';
    thRefreshSwatches();
    thPaint();
  }
  const thWinStyle = document.createElement('style');
  thWinStyle.textContent = ` #smm-theme-win { position:fixed !important; left:50%; top:50%; transform:translate(-50%,-50%); width:min(720px,94vw) !important; max-height:88vh !important; overflow:auto !important; margin:0 !important; z-index:2147483645 !important; display:none; box-sizing:border-box; } #smm-theme-win .smm-th-sw { width:92px; height:30px; border:2px solid rgba(255,255,255,.4); box-sizing:border-box; } #smm-theme-win svg { display:block; } #smm-theme-win .smm-th-chip { width:28px; height:28px; border-radius:50%; border:2px solid rgba(255,255,255,.6); cursor:pointer; padding:0; } #smm-theme-win .smm-th-chip:hover { transform:scale(1.12); } #smm-theme-win textarea { width:100%; font:10px Consolas,monospace; background:rgba(0,0,0,.3); color:#fff; border:2px solid rgba(255,255,255,.3); border-radius:8px; padding:6px; box-sizing:border-box; } `;
  (document.head || document.documentElement).appendChild(thWinStyle);

  function thPreview(id) {
    let d;
    const sw = (cls) => {
      d = el('div', 'smm-th-sw roundme_sm' + (cls ? ' ' + cls : ''));
      d.dataset.part = id;
      return d;
    };
    if (id === 'win' || id === 'app' || (TH_DEFSW[id] && id !== 'scroll')) return sw('');
    if (id === 'scroll') {
      sw('');
      d.style.height = '12px';
      d.style.borderRadius = '8px';
      return d;
    }
    if (id === 'head') return sw('bg_blue3');
    if (id === 'box') return sw('bg_blue2');
    if (id === 'panel') return sw('bg_blue6');
    if (id === 'btnBlue') {
      d = document.createElement('button');
      d.className =
        'ss_button btn_blue bevel_blue box_relative pause-screen-ui btn-account-w-icon text-shadow-none text_blue1';
      d.innerHTML = '<i class="fas fa-cog"></i>';
      return d;
    }
    if (id === 'btnRed') return el('button', 'ss_button btn_sm btn_red bevel_red', 'OK');
    if (id === 'btnYolk') return el('button', 'ss_button btn_sm btn_yolk bevel_yolk', 'OK');
    if (id === 'btnGreen') return el('button', 'ss_button btn_sm btn_green bevel_green', 'OK');
    if (id === 'tab') {
      d = el('button', 'ss_bigtab bevel_blue roundme_md font-sigmar', '🎮');
      d.style.cssText = 'width:56px;height:34px';
      return d;
    }
    if (id === 'nav') {
      d = el('div');
      d.innerHTML =
        '<svg viewBox="0 0 350 66" width="120" height="23"><path class="main-nav-item-bg" d="M289.124 64H2V2h338.08c11.045 0 16.429 13.48 8.42 21.084L317.213 52.79A40.795 40.795 0 0 1 289.123 64Z" style="stroke-miterlimit: 10; stroke-width: 4px; fill-rule: evenodd;"></path></svg>';
      return d;
    }
    if (id === 'textWhite' || id === 'textYellow') {
      d = el('span', (id === 'textWhite' ? 'text_white' : 'text_yellow') + ' font-800', 'Aa');
      d.style.fontSize = '24px';
      return d;
    }
    d = el('span', 'text_blue1 font-800', 'Aa');
    d.style.fontSize = '24px';
    return d;
  }
  function thRefreshSwatches() {
    const c = settings.theme.colors,
      im = TH.urls;
    document.querySelectorAll('#smm-theme-win .smm-th-sw').forEach((d) => {
      const id = d.dataset.part;
      let v = '';
      if (im[id]) v = 'url("' + im[id] + '") center/cover no-repeat ' + (c[id] || 'transparent');
      else if (c[id])
        v =
          id === 'win' ? 'linear-gradient(' + thMix(c[id], [255, 255, 255], 0.14) + ',' + c[id] + ')' : c[id];
      else if (id === 'win' || id === 'app') v = 'linear-gradient(#1192bc,#5bb2d2)';
      else if (TH_DEFSW[id]) v = TH_DEFSW[id];
      if (v) d.style.setProperty('background', v, 'important');
      else d.style.removeProperty('background');
    });
  }
  function thCurrentHex(id, prev) {
    const o = settings.theme.colors[id];
    if (o) return o;
    if (id === 'scroll') return '#8a8a8a';
    try {
      const cs = getComputedStyle(prev),
        p = prev.querySelector && prev.querySelector('.main-nav-item-bg');
      if (id === 'nav' && p) return thRgbToHex(getComputedStyle(p).fill) || '#4a9eff';
      if (id === 'textBlue' || id === 'textWhite' || id === 'textYellow')
        return thRgbToHex(cs.color) || '#4a9eff';
      return thRgbToHex(cs.backgroundColor) || '#4a9eff';
    } catch (e) {
      return '#4a9eff';
    }
  }

  // ---------- imágenes ----------
  function thSetUrl(id, bytes, type) {
    if (TH.urls[id]) {
      try {
        URL.revokeObjectURL(TH.urls[id]);
      } catch (e) {}
    }
    TH.urls[id] = URL.createObjectURL(new Blob([bytes], { type: type || 'image/png' }));
  }
  async function thDropImage(id) {
    delete settings.theme.imgs[id];
    if (TH.urls[id]) {
      try {
        URL.revokeObjectURL(TH.urls[id]);
      } catch (e) {}
      delete TH.urls[id];
    }
    await idbDel('theme-' + id);
  }
  async function thLoadRaw() {
    TH.rawCss = '';
    try {
      const v = await idbGet('theme-raw');
      if (v && typeof v.css === 'string') {
        let css = v.css;
        Object.keys(v.imgs || {}).forEach((id) => {
          const i = v.imgs[id];
          if (!i || !/^image\/(png|jpeg|webp|gif)$/.test(i.type) || typeof i.b64 !== 'string') return;
          const bytes = Uint8Array.from(atob(i.b64), (ch) => ch.charCodeAt(0));
          css = css
            .split('__SMM_IMG_' + id + '__')
            .join(URL.createObjectURL(new Blob([bytes], { type: i.type })));
        });
        TH.rawCss = css;
      }
    } catch (e) {
      log('tema raw', e);
    }
    applyTheme();
  }
  async function thLoadImages() {
    for (const p of TH_PARTS) {
      if (!settings.theme.imgs[p.id]) continue;
      try {
        const v = await idbGet('theme-' + p.id);
        if (v && v.bytes) thSetUrl(p.id, v.bytes, v.type);
      } catch (e) {
        log('tema', e);
      }
    }
    if (TX.raw) await thLoadRaw();
    applyTheme();
    themeWin.render();
  }
  async function thAddImage(id, file) {
    TH.msg = '';
    TH.ok = false;
    try {
      if (file.size > 4 * 1024 * 1024) TH.msg = thS().big;
      else {
        const bytes = await file.arrayBuffer();
        await idbPut('theme-' + id, { bytes, type: file.type || 'image/png' });
        thSetUrl(id, bytes, file.type);
        settings.theme.imgs[id] = true;
        saveSettings();
        applyTheme();
      }
    } catch (e) {
      TH.msg = thS().bad;
    }
    themeWin.render();
  }
  async function thRemoveImage(id) {
    await thDropImage(id);
    delete TX.op[id];
    txSave();
    saveSettings();
    applyTheme();
    themeWin.render();
  }

  // ---------- exportar / importar ----------
  const TH_MATCHES = [
    '*://*.shellshock.io/*',
    '*://*.shell.onlypuppy7.online/*',
    '*://*.algebra.best/*',
    '*://*.algebra.vip/*',
    '*://*.biologyclass.club/*',
    '*://*.deadlyegg.com/*',
    '*://*.deathegg.world/*',
    '*://*.eggboy.club/*',
    '*://*.eggboy.xyz/*',
    '*://*.eggcombat.com/*',
    '*://*.egg.dance/*',
    '*://*.eggfacts.fun/*',
    '*://*.egghead.institute/*',
    '*://*.eggisthenewblack.com/*',
    '*://*.eggsarecool.com/*',
    '*://*.geometry.best/*',
    '*://*.geometry.monster/*',
    '*://*.geometry.pw/*',
    '*://*.geometry.report/*',
    '*://*.hardboiled.life/*',
    '*://*.hardshell.life/*',
    '*://*.humanorganising.org/*',
    '*://*.mathactivity.xyz/*',
    '*://*.mathactivity.club/*',
    '*://*.mathdrills.info/*',
    '*://*.mathdrills.life/*',
    '*://*.mathfun.rocks/*',
    '*://*.mathgames.world/*',
    '*://*.math.international/*',
    '*://*.mathlete.fun/*',
    '*://*.mathlete.pro/*',
    '*://*.overeasy.club/*',
    '*://*.risenegg.com/*',
    '*://*.scrambled.tech/*',
    '*://*.scrambled.today/*',
    '*://*.scrambled.us/*',
    '*://*.scrambled.world/*',
    '*://*.shellshockers.club/*',
    '*://*.shellshockers.life/*',
    '*://*.shellshockers.site/*',
    '*://*.shellshockers.us/*',
    '*://*.shellshockers.world/*',
    '*://*.shellshockers.xyz/*',
    '*://*.shellsocks.com/*',
    '*://*.softboiled.club/*',
    '*://*.urbanegger.com/*',
    '*://*.violentegg.club/*',
    '*://*.violentegg.fun/*',
    '*://*.yolk.best/*',
    '*://*.yolk.life/*',
    '*://*.yolk.rocks/*',
    '*://*.yolk.tech/*',
    '*://*.yolk.quest/*',
    '*://*.yolk.today/*',
    '*://*.zygote.cafe/*',
    '*://*.shellshockers.best/*',
    '*://*.eggboy.me/*',
    '*://*.shellshock.guru/*',
  ];
  function thB64(bytes) {
    const u = new Uint8Array(bytes);
    let str = '';
    for (let i = 0; i < u.length; i += 0x8000)
      str += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
    return btoa(str);
  }
  async function thBuildScript() {
    const o = settings.theme,
      urls = {},
      imgs = {};
    for (const id of Object.keys(o.imgs).filter((k) => o.imgs[k])) {
      const v = await idbGet('theme-' + id);
      if (v && v.bytes) {
        urls[id] = '__SMM_IMG_' + id + '__';
        imgs[id] = { type: v.type || 'image/png', b64: thB64(v.bytes) };
      }
    }
    const css = themeCss(urls, true);
    if (!css) return null;
    const nm =
      (o.name || 'My theme')
        .replace(/[\r\n]+/g, ' ')
        .trim()
        .slice(0, 40) || 'My theme';
    const data = { colors: o.colors, op: TX.op, fit: TX.fit, sel: TX.sel };
    const head = [
      '// ==UserScript==',
      '// @name         Shell Shockers | Theme - ' + nm,
      '// @namespace    http://tampermonkey.net/',
      '// @version      2.0',
      '// @description  Custom theme exported from Neonix (visual only)',
      '// @license      MIT',
    ].concat(
      TH_MATCHES.map((m) => '// @match        ' + m),
      ['// @grant        none', '// @run-at       document-start', '// ==/UserScript==', ''],
    );
    const code = [
      '(function () {',
      '\t"use strict";',
      '\tvar CSS = ' + JSON.stringify(css) + ';',
      '\tvar IMGS = ' + JSON.stringify(imgs) + ';',
      '\tvar SMM_DATA = ' + JSON.stringify(data) + ';',
      '\tfunction blobUrl(i) {',
      '\t\tvar b = atob(i.b64), u = new Uint8Array(b.length);',
      '\t\tfor (var k = 0; k < b.length; k++) u[k] = b.charCodeAt(k);',
      '\t\treturn URL.createObjectURL(new Blob([u], { type: i.type }));',
      '\t}',
      '\tObject.keys(IMGS).forEach(function (id) { CSS = CSS.split("__SMM_IMG_" + id + "__").join(blobUrl(IMGS[id])); });',
      '\tvar st = document.createElement("style");',
      '\tst.id = "smm-exported-theme";',
      '\tst.textContent = CSS;',
      '\t(document.head || document.documentElement).appendChild(st);',
      '})();',
      '',
    ];
    return { text: head.concat(code).join('\n'), name: nm };
  }
  async function thExport(copy) {
    const S = thS();
    TH.msg = '';
    TH.ok = false;
    try {
      const r = await thBuildScript();
      if (!r) TH.msg = S.expEmpty;
      else if (copy) {
        TH.ok = await copyText(r.text);
        TH.msg = TH.ok ? S.expCopied : S.expFail;
      } else {
        const url = URL.createObjectURL(new Blob([r.text], { type: 'text/javascript' }));
        const a = document.createElement('a');
        a.href = url;
        a.download =
          (r.name
            .replace(/[^\w\- ]+/g, '')
            .trim()
            .replace(/\s+/g, '-') || 'my-theme') + '.user.js';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        TH.ok = true;
        TH.msg = S.expDone((r.text.length / 1048576).toFixed(1));
      }
    } catch (e) {
      TH.msg = S.expFail;
      log('tema', e);
    }
    themeWin.render();
  }
  const TH_BADCSS = /@import|image-set\(|\bsrc\(|url\(\s*["']?(?!blob:|data:|__SMM_IMG_)/i;
  async function thImport(text) {
    const S = thS();
    TH.msg = '';
    TH.ok = false;
    try {
      if (typeof text !== 'string' || text.length > 14 * 1024 * 1024) throw new Error('size');
      const mI = text.match(/var IMGS = (\{.*\});/),
        imgs = mI ? JSON.parse(mI[1]) : {};
      const mD = text.match(/var SMM_DATA = (\{.*\});/);
      const o = settings.theme;
      if (mD) {
        // Tema hecho con este menú: se restaura editable
        const d = JSON.parse(mD[1]);
        for (const p of TH_PARTS) {
          if (o.imgs[p.id]) await thDropImage(p.id);
        }
        o.colors = {};
        TX.op = {};
        TX.sel = {};
        TX.hide = {};
        Object.keys(d.colors || {})
          .slice(0, 80)
          .forEach((k) => {
            const v = d.colors[k];
            if (/^\w{1,12}$/.test(k) && /^#[0-9a-fA-F]{6}$/.test(v)) o.colors[k] = v;
          });
        Object.keys(d.op || {})
          .slice(0, 24)
          .forEach((k) => {
            const v = d.op[k];
            if (/^\w{1,12}$/.test(k) && typeof v === 'number' && v >= 0 && v <= 100) TX.op[k] = Math.round(v);
          });
        Object.keys(d.sel || {})
          .slice(0, 24)
          .forEach((k) => {
            if (/^\w{1,12}$/.test(k) && typeof d.sel[k] === 'string') TX.sel[k] = d.sel[k].slice(0, 200);
          });
        if (['cover', 'contain', 'stretch'].indexOf(d.fit) !== -1) TX.fit = d.fit;
        for (const id of Object.keys(imgs)) {
          const def = TH_PARTS.find((p) => p.id === id && p.img),
            im = imgs[id];
          if (
            !def ||
            !im ||
            typeof im.b64 !== 'string' ||
            im.b64.length > 6000000 ||
            !/^image\/(png|jpeg|webp|gif)$/.test(im.type)
          )
            continue;
          const bytes = Uint8Array.from(atob(im.b64), (ch) => ch.charCodeAt(0)).buffer;
          await idbPut('theme-' + id, { bytes, type: im.type });
          thSetUrl(id, bytes, im.type);
          o.imgs[id] = true;
        }
        TX.raw = false;
        TH.rawCss = '';
        await idbDel('theme-raw');
        TH.msg = S.impDone;
      } else {
        // Tema de terceros: se guarda como capa de CSS
        const mC = text.match(/var CSS = ("(?:[^"\\]|\\.)*");/);
        if (!mC) throw new Error('nocss');
        const css = JSON.parse(mC[1]);
        if (TH_BADCSS.test(css)) {
          TH.msg = S.impUnsafe;
          themeWin.render();
          return;
        }
        await idbPut('theme-raw', { css, imgs });
        TX.raw = true;
        await thLoadRaw();
        TH.msg = S.impRaw;
      }
      TH.ok = true;
      o.on = true;
      txSave();
      saveSettings();
      applyTheme();
    } catch (e) {
      TH.msg = S.impFail;
      log('importar tema', e);
    }
    themeWin.render();
  }

  // ---------- diagnóstico ----------
  function thDetect() {
    const found = {},
      extra = [];
    const walk = (rs) =>
      Array.from(rs).forEach((r) => {
        if (r.cssRules && !r.selectorText) {
          walk(r.cssRules);
          return;
        }
        if (!r.selectorText || !r.style) return;
        const m = r.selectorText.match(/\.(?:bg|text|btn|bevel|box)_[\w-]+/g);
        if (!m) return;
        const v = r.style.backgroundColor || r.style.background || r.style.color || '';
        m.forEach((cl) => {
          if (!found[cl]) found[cl] = v.slice(0, 60);
          if (/^\.(bg_blue[2356]|popup_window)$/.test(cl) && extra.length < 14)
            extra.push(r.cssText.slice(0, 260));
        });
      });
    Array.from(document.styleSheets).forEach((ss) => {
      try {
        walk(ss.cssRules);
      } catch (e) {}
    });
    const rows = Object.keys(found).map((cl) => {
      let n = 0;
      try {
        n = document.querySelectorAll(cl).length;
      } catch (e) {}
      return { cl, n, v: found[cl] };
    });
    rows.sort((a, b) => (b.n > 0) - (a.n > 0) || a.cl.localeCompare(b.cl));
    const out = [],
      app = document.querySelector('#app');
    out.push('#app class: ' + (app ? app.className : '(no existe)'));
    out.push('--- elementos grandes con fondo (casi pantalla completa) ---');
    let big = 0;
    document.body.querySelectorAll('*').forEach((e) => {
      if (big >= 15 || e.closest('#smm, .smm-win, #smm-theme-win')) return;
      const r = e.getBoundingClientRect();
      if (r.width < innerWidth * 0.85 || r.height < innerHeight * 0.85) return;
      const cs = getComputedStyle(e);
      if (cs.backgroundImage === 'none' && !thRgbToHex(cs.backgroundColor)) return;
      big++;
      out.push(
        e.tagName.toLowerCase() +
          (e.id ? '#' + e.id : '') +
          (typeof e.className === 'string' && e.className
            ? '.' + e.className.trim().replace(/\s+/g, '.')
            : '') +
          ' | ' +
          cs.backgroundColor +
          ' ' +
          cs.backgroundImage.slice(0, 60),
      );
    });
    out.push('--- clases (nombre · cuántos elementos las usan ahora · color) ---');
    return out
      .concat(
        rows.slice(0, 150).map((x) => x.cl + '  ·  ' + x.n + '  ·  ' + x.v),
        ['--- reglas ---'],
        extra,
      )
      .join('\n');
  }

  // ---------- ventana ----------
  const themeWin = (function () {
    let w = null,
      bodyEl = null,
      titleEl = null,
      closeBtn = null;
    let open = false;
    function ensure() {
      if (w || !document.body) return;
      w = el('div', 'popup_window popup_lg roundme_md');
      w.id = 'smm-theme-win';
      const head = el('section', 'display-grid grid-column-2-eq paddings_xl bg_blue3 gap-sm');
      head.style.cursor = 'move';
      const h = el('header', 'f_row align-items-center');
      titleEl = el('h1', 'text-shadow-black-40 text_white nospace');
      h.appendChild(titleEl);
      const aside = el('aside', 'justify-self-end text-right');
      closeBtn = el('button', 'ss_button btn_md font-800 btn_yolk bevel_yolk');
      closeBtn.onmousedown = (e) => e.stopPropagation();
      closeBtn.onclick = () => api.set(false);
      aside.appendChild(closeBtn);
      head.appendChild(h);
      head.appendChild(aside);
      bodyEl = el('section', 'paddings_xl bg_blue6');
      w.appendChild(head);
      w.appendChild(bodyEl);
      document.body.appendChild(w);
      let drag = null;
      head.addEventListener('mousedown', (e) => {
        const r = w.getBoundingClientRect();
        drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
        w.style.setProperty('transform', 'none', 'important');
        w.style.left = r.left + 'px';
        w.style.top = r.top + 'px';
        e.preventDefault();
      });
      document.addEventListener('mousemove', (e) => {
        if (!drag) return;
        w.style.left = Math.max(0, Math.min(window.innerWidth - 80, e.clientX - drag.dx)) + 'px';
        w.style.top = Math.max(0, Math.min(window.innerHeight - 40, e.clientY - drag.dy)) + 'px';
      });
      document.addEventListener('mouseup', () => {
        drag = null;
      });
    }
    function row(id) {
      const o = settings.theme,
        def = TH_PARTS.find((p) => p.id === id),
        S = thS();
      const r = el('div', 'bg_blue2 roundme_lg');
      r.style.cssText =
        'display:grid;grid-template-columns:1fr auto auto;gap:8px 12px;align-items:center;padding:10px 14px;margin-bottom:8px';
      r.appendChild(el('div', 'text_white font-600', S.parts[id]));
      const mid = el('div');
      mid.style.cssText = 'display:flex;align-items:center;gap:10px;position:relative';
      const prev = thPreview(id);
      prev.style.cursor = 'pointer';
      prev.title = S.pick;
      const inp = el('input');
      inp.type = 'color';
      inp.style.cssText =
        'position:absolute;left:0;bottom:0;opacity:0;width:1px;height:1px;pointer-events:none';
      const hex = el('span', 'text_white opacity-7', o.colors[id] || '—');
      hex.style.minWidth = '62px';
      prev.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        inp.value = thCurrentHex(id, prev);
        if (typeof inp.showPicker === 'function') {
          try {
            inp.showPicker();
            return;
          } catch (err) {}
        }
        inp.click();
      };
      inp.oninput = () => {
        o.colors[id] = inp.value;
        hex.textContent = inp.value;
        applyTheme();
      };
      inp.onchange = () => saveSettings();
      mid.appendChild(prev);
      mid.appendChild(inp);
      mid.appendChild(hex);
      r.appendChild(mid);
      const act = el('div');
      act.style.cssText = 'display:flex;gap:6px;align-items:center';
      if (o.colors[id]) {
        const x = el('button', 'ss_button btn_sm btn_yolk bevel_yolk', '✕');
        x.title = S.rmCol;
        x.onclick = () => {
          delete o.colors[id];
          saveSettings();
          applyTheme();
          api.render();
        };
        act.appendChild(x);
      }
      if (def.img) {
        const up = el('button', 'ss_button btn_sm btn_blue bevel_blue', S.png);
        up.onclick = () => {
          TH.pendingPart = id;
          if (TH.fileEl) TH.fileEl.click();
        };
        act.appendChild(up);
        if (o.imgs[id]) {
          const rm = el('button', 'ss_button btn_sm btn_yolk bevel_yolk', '🖼✕');
          rm.title = S.rmImg;
          rm.onclick = () => thRemoveImage(id);
          act.appendChild(rm);
        }
      }
      if (id === 'itemMask') {
        const hid = !!TX.hide.itemMask;
        const hb = el(
          'button',
          'ss_button btn_sm ' + (hid ? 'btn_green bevel_green' : 'btn_blue bevel_blue'),
          hid ? S.showBtn : S.hideBtn,
        );
        hb.onclick = () => {
          if (TX.hide.itemMask) delete TX.hide.itemMask;
          else TX.hide.itemMask = true;
          txSave();
          applyTheme();
          api.render();
        };
        act.insertBefore(hb, act.firstChild);
      }
      r.appendChild(act);
      if (def.img) {
        const ext = el('div');
        ext.style.cssText = 'grid-column:1/-1;display:flex;align-items:center;gap:10px;flex-wrap:wrap';
        ext.appendChild(el('span', 'text_white opacity-7', S.rec + ': ' + def.rec + ' px'));
        if (o.imgs[id]) {
          const cur = TX.op[id] === undefined ? 100 : TX.op[id];
          ext.appendChild(el('span', 'text_white', S.opac));
          const val = el('b', 'text_white', cur + '%');
          const rg = el('input');
          rg.type = 'range';
          rg.min = '0';
          rg.max = '100';
          rg.step = '5';
          rg.value = String(cur);
          rg.style.flex = '1';
          rg.oninput = () => {
            TX.op[id] = parseInt(rg.value, 10);
            val.textContent = rg.value + '%';
            applyTheme();
          };
          rg.onchange = () => txSave();
          ext.appendChild(rg);
          ext.appendChild(val);
        }
        r.appendChild(ext);
      }
      return r;
    }
    const api = {
      isOpen: () => open,
      render() {
        if (!w) return;
        const S = thS(),
          o = settings.theme;
        titleEl.textContent = S.title;
        closeBtn.textContent = S.close;
        bodyEl.innerHTML = '';
        if (!TH.fileEl) {
          TH.fileEl = el('input');
          TH.fileEl.type = 'file';
          TH.fileEl.accept = 'image/png,image/jpeg,image/webp';
          TH.fileEl.style.display = 'none';
          TH.fileEl.onchange = () => {
            const f = TH.fileEl.files && TH.fileEl.files[0];
            TH.fileEl.value = '';
            if (f && TH.pendingPart) thAddImage(TH.pendingPart, f);
          };
          document.body.appendChild(TH.fileEl);
        }
        if (!TH.impEl) {
          TH.impEl = el('input');
          TH.impEl.type = 'file';
          TH.impEl.accept = '.js,.txt,.json,text/javascript,text/plain';
          TH.impEl.style.display = 'none';
          TH.impEl.onchange = async () => {
            const f = TH.impEl.files && TH.impEl.files[0];
            TH.impEl.value = '';
            if (f) thImport(await f.text());
          };
          document.body.appendChild(TH.impEl);
        }
        // barra superior
        const top = el('div', 'bg_blue2 roundme_lg');
        top.style.cssText =
          'padding:10px 14px;margin-bottom:8px;display:flex;flex-wrap:wrap;align-items:center;gap:10px';
        const tg = el(
          'button',
          'ss_button btn_sm ' + (o.on ? 'btn_green bevel_green' : 'btn_yolk bevel_yolk'),
          o.on ? S.on : S.off,
        );
        tg.onclick = () => {
          o.on = !o.on;
          saveSettings();
          applyTheme();
          api.render();
        };
        top.appendChild(tg);
        top.appendChild(el('span', 'text_white font-600', S.presets));
        const chips = el('div');
        chips.style.cssText = 'display:flex;gap:6px;align-items:center';
        const orig = el('button', 'ss_button btn_sm btn_blue bevel_blue', S.original);
        orig.onclick = () => {
          o.colors = {};
          saveSettings();
          applyTheme();
          api.render();
        };
        chips.appendChild(orig);
        [
          [0, 'Rojo'],
          [25, 'Naranja'],
          [130, 'Verde'],
          [175, 'Turquesa'],
          [270, 'Morado'],
          [320, 'Rosa'],
        ].forEach(([hue, name]) => {
          const ch = el('button', 'smm-th-chip');
          ch.style.background = thHsl(hue, 72, 45);
          ch.title = name;
          ch.onclick = () => {
            Object.assign(o.colors, thPalette(hue));
            delete TX.hide.itemMask;
            txSave();
            saveSettings();
            applyTheme();
            api.render();
          };
          chips.appendChild(ch);
        });
        top.appendChild(chips);
        bodyEl.appendChild(top);
        // ajuste de imágenes
        const fitRow = el('div', 'bg_blue2 roundme_lg');
        fitRow.style.cssText =
          'padding:10px 14px;margin-bottom:8px;display:flex;flex-wrap:wrap;align-items:center;gap:10px';
        fitRow.appendChild(el('span', 'text_white font-600', S.fit));
        [
          ['cover', S.fitCover],
          ['contain', S.fitContain],
          ['stretch', S.fitStretch],
        ].forEach(([k, label]) => {
          const b = el(
            'button',
            'ss_button btn_sm ' + (TX.fit === k ? 'btn_green bevel_green' : 'btn_blue bevel_blue'),
            label,
          );
          b.onclick = () => {
            TX.fit = k;
            txSave();
            applyTheme();
            api.render();
          };
          fitRow.appendChild(b);
        });
        bodyEl.appendChild(fitRow);
        TH_GROUPS.forEach(([gid, ids]) => {
          const shut = !!TH.closed[gid];
          const gh = el(
            'div',
            'text_white font-700',
            (shut ? '▸ ' : '▾ ') + (S.groups[gid] || gid) + '  (' + ids.length + ')',
          );
          gh.style.cssText = 'cursor:pointer;margin:14px 2px 6px;font-size:15px;opacity:.95;user-select:none';
          gh.onclick = () => {
            const st = w.scrollTop;
            TH.closed[gid] = !TH.closed[gid];
            api.render();
            w.scrollTop = st;
          };
          bodyEl.appendChild(gh);
          if (!shut) ids.forEach((id) => bodyEl.appendChild(row(id)));
        });
        if (TH.msg) {
          const m = el('div', 'text_white', TH.msg);
          m.style.cssText = (TH.ok ? 'color:#c8ffd0' : 'color:#ffd1cc') + ';margin:6px 2px';
          bodyEl.appendChild(m);
        }
        // importar / exportar
        const ex = el('div', 'bg_blue2 roundme_lg');
        ex.style.cssText =
          'padding:10px 14px;margin-top:8px;display:flex;flex-wrap:wrap;align-items:center;gap:10px';
        ex.appendChild(el('span', 'text_white font-600', S.expName));
        const nm = el('input');
        nm.type = 'text';
        nm.maxLength = 40;
        nm.placeholder = 'My theme';
        nm.value = o.name || '';
        nm.spellcheck = false;
        nm.style.cssText =
          'flex:1;min-width:140px;padding:6px 8px;border-radius:8px;border:2px solid rgba(255,255,255,.4);background:rgba(0,0,0,.25);color:#fff;font-weight:600;font-size:13px;outline:none';
        nm.oninput = () => {
          o.name = nm.value.slice(0, 40);
        };
        nm.onchange = () => saveSettings();
        const dl = el('button', 'ss_button btn_sm btn_green bevel_green', S.expDl);
        dl.onclick = () => thExport(false);
        const cp = el('button', 'ss_button btn_sm btn_blue bevel_blue', S.expCopy);
        cp.onclick = () => thExport(true);
        ex.appendChild(nm);
        ex.appendChild(dl);
        ex.appendChild(cp);
        bodyEl.appendChild(ex);
        const im = el('div', 'bg_blue2 roundme_lg');
        im.style.cssText =
          'padding:10px 14px;margin-top:8px;display:flex;flex-wrap:wrap;align-items:center;gap:10px';
        const bi = el('button', 'ss_button btn_sm btn_green bevel_green', S.imp);
        bi.onclick = () => TH.impEl.click();
        const bp = el('button', 'ss_button btn_sm btn_blue bevel_blue', S.impPaste);
        bp.onclick = () => {
          navigator.clipboard
            .readText()
            .then(thImport)
            .catch(() => {
              TH.msg = S.impFail;
              TH.ok = false;
              api.render();
            });
        };
        im.appendChild(bi);
        im.appendChild(bp);
        if (TX.raw) {
          const br = el('button', 'ss_button btn_sm btn_red bevel_red', S.rmRaw);
          br.onclick = async () => {
            TX.raw = false;
            TH.rawCss = '';
            await idbDel('theme-raw');
            txSave();
            applyTheme();
            api.render();
          };
          im.appendChild(br);
        }
        bodyEl.appendChild(im);
        // avanzado
        const adv = el('div', 'bg_blue2 roundme_lg');
        adv.style.cssText = 'padding:10px 14px;margin-top:8px';
        const ah = el('div', 'text_white font-600', (TH.adv ? '▾ ' : '▸ ') + S.adv);
        ah.style.cursor = 'pointer';
        ah.onclick = () => {
          TH.adv = !TH.adv;
          api.render();
        };
        adv.appendChild(ah);
        if (TH.adv) {
          adv.appendChild(el('div', 'text_white opacity-7', S.selTitle));
          Object.keys(TH_SELD).forEach((id) => {
            const rowE = el('div');
            rowE.style.cssText = 'display:flex;gap:8px;align-items:center;margin-top:6px';
            const lb = el('span', 'text_white', S.parts[id]);
            lb.style.minWidth = '150px';
            const inp = el('input');
            inp.type = 'text';
            inp.spellcheck = false;
            inp.value = thSel(id);
            inp.style.cssText =
              'flex:1;padding:5px 7px;border-radius:8px;border:2px solid rgba(255,255,255,.35);background:rgba(0,0,0,.25);color:#fff;font-size:12px;outline:none';
            inp.onchange = () => {
              const v = inp.value.trim();
              try {
                if (v) document.querySelector(v);
              } catch (e) {
                inp.style.borderColor = '#ff4040';
                return;
              }
              inp.style.borderColor = '';
              if (!v || v === TH_SELD[id]) delete TX.sel[id];
              else TX.sel[id] = v;
              txSave();
              applyTheme();
            };
            rowE.appendChild(lb);
            rowE.appendChild(inp);
            adv.appendChild(rowE);
          });
          const bt = el('div');
          bt.style.cssText = 'display:flex;gap:8px;margin-top:8px';
          const rs = el('button', 'ss_button btn_sm btn_yolk bevel_yolk', S.selReset);
          rs.onclick = () => {
            TX.sel = {};
            txSave();
            applyTheme();
            api.render();
          };
          const dt = el('button', 'ss_button btn_sm btn_blue bevel_blue', S.detect);
          const ta = el('textarea');
          ta.rows = 10;
          ta.readOnly = true;
          ta.style.marginTop = '8px';
          ta.style.display = TH.diag ? 'block' : 'none';
          ta.value = TH.diag;
          dt.onclick = () => {
            TH.diag = thDetect();
            ta.value = TH.diag;
            ta.style.display = 'block';
            ta.focus();
            ta.select();
          };
          bt.appendChild(rs);
          bt.appendChild(dt);
          adv.appendChild(bt);
          adv.appendChild(ta);
        }
        bodyEl.appendChild(adv);
        // pie
        const foot = el('div');
        foot.style.cssText =
          'display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:8px';
        const note = el('p', 'text_white opacity-7 nospace', S.note);
        note.style.fontSize = '12px';
        const rs2 = el('button', 'ss_button btn_sm btn_yolk bevel_yolk', S.reset);
        rs2.onclick = async () => {
          for (const p of TH_PARTS) {
            if (settings.theme.imgs[p.id]) await thDropImage(p.id);
          }
          settings.theme.colors = {};
          settings.theme.imgs = {};
          TX.op = {};
          TX.sel = {};
          TX.hide = {};
          TX.fit = 'cover';
          TX.raw = false;
          TH.rawCss = '';
          await idbDel('theme-raw');
          txSave();
          saveSettings();
          applyTheme();
          api.render();
        };
        foot.appendChild(note);
        foot.appendChild(rs2);
        bodyEl.appendChild(foot);
        thRefreshSwatches();
      },
      sync() {
        if (open) {
          ensure();
          api.render();
        }
        if (w) w.style.display = open ? 'block' : 'none';
      },
      set(v) {
        if (v && SX.closeOthers) exCloseAll();
        open = v;
        api.sync();
        renderMenu();
      },
      toggle() {
        api.set(!open);
      },
    };
    return api;
  })();
  registerModule({
    id: 'theme',
    category: { id: 'color', order: 1, label: () => t('catColor') },
    name: () => thS().mod,
    isOpen: () => themeWin.isOpen(),
    toggle: () => themeWin.toggle(),
  });
  applyTheme();
  Object.assign(I18N.es, {
    modGen: 'Generador de nombres',
    gnName: 'Tu nombre',
    gnFromField: 'Usar el del campo',
    gnDeco: 'Decoración',
    gnNone: 'Ninguna',
    gnRandom: '🎲 Aleatorio',
    gnUse: 'Usar',
    gnCopy: 'Copiar',
    gnCopied: '¡Copiado!',
    gnFont: 'Fuente detectada',
    gnFontUnknown: 'no se pudo leer (abre la pantalla de inicio)',
    gnLimit: 'Límite del campo',
    gnNoLimit: 'sin límite visible',
    gnChars: 'caracteres',
    gnOk: 'Parece verse bien en la fuente',
    gnWarn: 'Puede que falten caracteres en la fuente del juego',
    gnUnk: 'No se pudo comprobar',
    gnTooLong: 'Más largo que el límite: se recorta al usarlo',
    gnNoInput: 'No encontré el campo de nombre del juego (abre la pantalla de inicio).',
    gnApplied: 'Puesto en el campo de nombre.',
    gnChanged: (v) => 'El juego cambió el nombre a: «' + v + '». Ese estilo no lo acepta.',
    gnEmpty: 'Escribe un nombre arriba.',
    gnStyles: 'Estilos',
    gnNote:
      'La comprobación de la fuente es una estimación. Lo que ven los demás jugadores lo decide el servidor: si no acepta un carácter, mostrará un nombre predeterminado.',
  });
  Object.assign(I18N.en, {
    modGen: 'Name generator',
    gnName: 'Your name',
    gnFromField: 'Use the one in the field',
    gnDeco: 'Decoration',
    gnNone: 'None',
    gnRandom: '🎲 Random',
    gnUse: 'Use',
    gnCopy: 'Copy',
    gnCopied: 'Copied!',
    gnFont: 'Detected font',
    gnFontUnknown: 'could not be read (open the home screen)',
    gnLimit: 'Field limit',
    gnNoLimit: 'no visible limit',
    gnChars: 'characters',
    gnOk: 'Seems to render fine in the font',
    gnWarn: 'Some characters may be missing in the game’s font',
    gnUnk: 'Could not check',
    gnTooLong: 'Longer than the limit: it will be trimmed when used',
    gnNoInput: 'I couldn’t find the game’s name field (open the home screen).',
    gnApplied: 'Put in the name field.',
    gnChanged: (v) => 'The game changed the name to: “' + v + '”. It doesn’t accept that style.',
    gnEmpty: 'Type a name above.',
    gnStyles: 'Styles',
    gnNote:
      'The font check is an estimate. What other players see is decided by the server: if it doesn’t accept a character, it shows a default name.',
  });
  const GS = { msg: '', ok: false, rand: null };
  const GS_A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    GS_a = 'abcdefghijklmnopqrstuvwxyz',
    GS_0 = '0123456789';
  const gsSeq = (start, n) => Array.from({ length: n }, (_, i) => String.fromCodePoint(start + i));
  const gsMk = (id, n, U, L, D, ex) => ({
    id,
    n,
    fn: (text) =>
      Array.from(text)
        .map((ch) => {
          if (ex && ex[ch]) return ex[ch];
          const i = GS_A.indexOf(ch);
          if (i >= 0) return U[i];
          const j = GS_a.indexOf(ch);
          if (j >= 0) return L[j];
          const k = GS_0.indexOf(ch);
          if (k >= 0 && D) return D[k];
          return ch;
        })
        .join(''),
  });
  const GS_LEET = {
    a: '4',
    e: '3',
    i: '1',
    o: '0',
    s: '5',
    t: '7',
    A: '4',
    E: '3',
    I: '1',
    O: '0',
    S: '5',
    T: '7',
  };
  const GS_STYLES = [
    { id: 'plain', n: ['Normal', 'Plain'], fn: (x) => x },
    { id: 'upper', n: ['MAYÚSCULAS', 'UPPERCASE'], fn: (x) => x.toUpperCase() },
    { id: 'lower', n: ['minúsculas', 'lowercase'], fn: (x) => x.toLowerCase() },
    {
      id: 'alt',
      n: ['aLtErNaDo', 'aLtErNaTiNg'],
      fn: (x) =>
        Array.from(x)
          .map((c, i) => (i % 2 ? c.toLowerCase() : c.toUpperCase()))
          .join(''),
    },
    {
      id: 'leet',
      n: ['Leet (4SC11)', 'Leet (4SC11)'],
      fn: (x) =>
        Array.from(x)
          .map((c) => GS_LEET[c] || c)
          .join(''),
    },
    gsMk('full', ['Ancho completo', 'Fullwidth'], gsSeq(0xff21, 26), gsSeq(0xff41, 26), gsSeq(0xff10, 10)),
    gsMk('circ', ['Círculos', 'Circled'], gsSeq(0x24b6, 26), gsSeq(0x24d0, 26), [
      '⓪',
      '①',
      '②',
      '③',
      '④',
      '⑤',
      '⑥',
      '⑦',
      '⑧',
      '⑨',
    ]),
    gsMk(
      'caps',
      ['Versalitas', 'Small caps'],
      Array.from('ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ'),
      Array.from('ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ'),
      null,
    ),
    gsMk(
      'sup',
      ['Superíndice', 'Superscript'],
      Array.from('ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁⱽᵂˣʸᶻ'),
      Array.from('ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ'),
      Array.from('⁰¹²³⁴⁵⁶⁷⁸⁹'),
    ),
    gsMk('bold', ['Negrita', 'Bold'], gsSeq(0x1d400, 26), gsSeq(0x1d41a, 26), gsSeq(0x1d7ce, 10)),
    gsMk('ital', ['Cursiva', 'Italic'], gsSeq(0x1d434, 26), gsSeq(0x1d44e, 26), null, { h: 'ℎ' }),
    gsMk('bital', ['Negrita cursiva', 'Bold italic'], gsSeq(0x1d468, 26), gsSeq(0x1d482, 26), null),
    gsMk('scr', ['Manuscrita', 'Script'], gsSeq(0x1d49c, 26), gsSeq(0x1d4b6, 26), null, {
      B: 'ℬ',
      E: 'ℰ',
      F: 'ℱ',
      H: 'ℋ',
      I: 'ℐ',
      L: 'ℒ',
      M: 'ℳ',
      R: 'ℛ',
      e: 'ℯ',
      g: 'ℊ',
      o: 'ℴ',
    }),
    gsMk('bscr', ['Manuscrita negrita', 'Bold script'], gsSeq(0x1d4d0, 26), gsSeq(0x1d4ea, 26), null),
    gsMk('frak', ['Gótica', 'Fraktur'], gsSeq(0x1d504, 26), gsSeq(0x1d51e, 26), null, {
      C: 'ℭ',
      H: 'ℌ',
      I: 'ℑ',
      R: 'ℜ',
      Z: 'ℨ',
    }),
    gsMk('bfrak', ['Gótica negrita', 'Bold fraktur'], gsSeq(0x1d56c, 26), gsSeq(0x1d586, 26), null),
    gsMk(
      'dbl',
      ['Doble trazo', 'Double-struck'],
      gsSeq(0x1d538, 26),
      gsSeq(0x1d552, 26),
      gsSeq(0x1d7d8, 10),
      { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' },
    ),
    gsMk('sans', ['Sans', 'Sans'], gsSeq(0x1d5a0, 26), gsSeq(0x1d5ba, 26), gsSeq(0x1d7e2, 10)),
    gsMk('sansb', ['Sans negrita', 'Sans bold'], gsSeq(0x1d5d4, 26), gsSeq(0x1d5ee, 26), gsSeq(0x1d7ec, 10)),
    gsMk('mono', ['Monoespaciada', 'Monospace'], gsSeq(0x1d670, 26), gsSeq(0x1d68a, 26), gsSeq(0x1d7f6, 10)),
  ];
  const GS_DECOS = [
    { id: 'none', l: '', r: '' },
    { id: 'star', l: '★', r: '★' },
    { id: 'spark', l: '✦', r: '✦' },
    { id: 'crown', l: '♛', r: '♛' },
    { id: 'skull', l: '☠', r: '☠' },
    { id: 'swords', l: '⚔', r: '⚔' },
    { id: 'heart', l: '♥', r: '♥' },
    { id: 'br1', l: '『', r: '』' },
    { id: 'br2', l: '【', r: '】' },
    { id: 'ang', l: '«', r: '»' },
    { id: 'xx', l: 'xX', r: 'Xx' },
    { id: 'dash', l: '-', r: '-' },
    { id: 'und', l: '_', r: '_' },
  ];
  const gsStyleName = (st) => st.n[settings.lang === 'es' ? 0 : 1];
  const gsDeco = () => GS_DECOS.find((d) => d.id === settings.gen.deco) || GS_DECOS[0];
  const gsBuild = (st, text) => {
    const d = gsDeco();
    return d.l + st.fn(text) + d.r;
  };
  function gsNameInput() {
    const all = Array.from(document.querySelectorAll('input[type=text], input:not([type])')).filter(
      isNameField,
    );
    return all.find(visibleEl) || all[0] || null;
  }
  const gsFirstFamily = (ff) => (String(ff || '').split(',')[0] || '').replace(/["']/g, '').trim();
  function gsFonts() {
    const f = (e) => (e ? getComputedStyle(e).fontFamily : '');
    return { input: f(gsNameInput()), list: f(document.querySelector('.playerSlot--name')) };
  }
  let gsCtx = null;
  function gsHasGlyph(ch, family) {
    if (ch === ' ') return true;
    if (!gsCtx) gsCtx = document.createElement('canvas').getContext('2d');
    gsCtx.font = '32px "' + family + '", serif';
    const a = gsCtx.measureText(ch).width;
    gsCtx.font = '32px "' + family + '", monospace';
    const b = gsCtx.measureText(ch).width;
    return Math.abs(a - b) < 0.01;
  }
  function gsCompat(text) {
    const fam = gsFirstFamily(gsFonts().input);
    if (!fam || /^(sans-serif|serif|monospace|system-ui|cursive|fantasy)$/i.test(fam)) return 'unk';
    return Array.from(text).every((ch) => gsHasGlyph(ch, fam)) ? 'ok' : 'warn';
  }
  // El juego (igual que el módulo «Emojis en nombres») entiende códigos &#NNN;
  // así que los estilos Unicode se envían codificados.
  const GX_KEY = 'smmGenX_v1';
  const GX = (function () {
    const d = { only: true };
    try {
      const r = JSON.parse(localStorage.getItem(GX_KEY));
      if (r && typeof r.only === 'boolean') d.only = r.only;
    } catch (e) {}
    return d;
  })();
  const gxSave = () => {
    try {
      localStorage.setItem(GX_KEY, JSON.stringify({ only: GX.only }));
    } catch (e) {}
  };
  const GS_MAX = 37; // límite real del campo de nombre (medido en el juego)
  const gsOut = (s) => s;
  const gsLen = (s) => Array.from(s).length;
  function gsTrim(s, max) {
    if (!max || gsLen(s) <= max) return s;
    return Array.from(s).slice(0, max).join('');
  }
  function gsSet(inp, v) {
    try {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(inp, v);
    } catch (e) {
      inp.value = v;
    }
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    inp.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function gsApply(txt) {
    const inp = gsNameInput();
    if (!inp) {
      GS.msg = t('gnNoInput');
      GS.ok = false;
      genWin.render();
      return;
    }
    const max = GS_MAX;
    const out = gsTrim(txt, max);
    gsSet(inp, out);
    GS.msg = t('gnApplied');
    GS.ok = true;
    genWin.render();
    setTimeout(() => {
      if (inp.value !== out) {
        GS.msg = t('gnChanged')(inp.value);
        GS.ok = false;
        genWin.render();
      }
    }, 400);
  }
  Object.assign(I18N.es, {
    gnPHead:
      '✓ = el campo lo dejó igual · ✗ = cambió. El punto final deja ver qué caracteres desaparecen. Ojo: solo mide el campo; el servidor puede filtrar después, y el límite de largo también recorta.',
    gnEnc: 'Enviar como código &#…; (recomendado)',
    gnProbe: 'Probar qué acepta el campo',
    gnPPlain: 'Texto normal',
    gnPRaw: 'Negrita matemática',
    gnPFull: 'Ancho completo',
    gnPEmoji: 'Emoji directo',
    gnPEnt: 'Código &#…;',
    gnPOk: 'el campo lo conserva',
    gnPNo: (v) => 'el juego lo cambió a «' + v + '»',
    gnEncNote:
      'Con el código &#…; el juego muestra el estilo aunque el campo no acepte el carácter directo. Activa «Emojis en nombres» para verlo decodificado en tu pantalla. Ojo: cada carácter ocupa ~9 de la longitud máxima.',
  });
  Object.assign(I18N.en, {
    gnPHead:
      '✓ = the field kept it · ✗ = changed. The trailing dot shows which characters disappear. Note: this only measures the field; the server may filter later, and the length limit also trims.',
    gnEnc: 'Send as &#…; code (recommended)',
    gnProbe: 'Test what the field accepts',
    gnPPlain: 'Plain text',
    gnPRaw: 'Math bold',
    gnPFull: 'Fullwidth',
    gnPEmoji: 'Direct emoji',
    gnPEnt: '&#…; code',
    gnPOk: 'the field keeps it',
    gnPNo: (v) => 'the game changed it to “' + v + '”',
    gnEncNote:
      'With the &#…; code the game shows the style even if the field rejects the raw character. Turn on “Emoji names” to see it decoded on your screen. Note: each character takes ~9 of the max length.',
  });

  const genStyle = document.createElement('style');
  genStyle.textContent = ` #smm-win-gen { width:420px; } .smm-win .gn-prev { flex:1; min-width:0; font-size:16px; color:#fff; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; user-select:text; } .smm-win .gn-meta { font-size:9px; color:#777; white-space:nowrap; } .smm-win .gn-meta.bad { color:#ff8a80; } .smm-win .gn-ic { width:16px; text-align:center; font-size:12px; } .smm-win .gn-rand { background:#202a36; } `;
  (document.head || document.documentElement).appendChild(genStyle);

  // ---- Compatibilidad con el campo de nombre (datos medidos: límite 37; acepta hasta U+024F y algunos símbolos CJK) ----
  function gsHeur(cp) {
    if (cp <= 0x24f) return true; // ASCII, Latin-1, Latin extendido A/B completo
    if (cp >= 0x250 && cp <= 0x2af) return false; // IPA: rechazado en bloque
    if (cp === 0x2c60 || cp === 0x2c63 || cp === 0x2c64) return true; // Ⱡ Ᵽ Ɽ
    if ((cp >= 0x3008 && cp <= 0x3011) || cp === 0x3014 || cp === 0x3015) return true; // 〈〉《》「」『』【】〔〕
    if (cp === 0x4e47 || cp === 0x4e59 || cp === 0x5369 || cp === 0x5f61) return true; // 乇 乙 卩 彡
    if (cp > 0xffff) return false; // matemáticas, emojis
    if (cp >= 0x1d00 && cp <= 0x1dbf) return false; // versalitas / superíndices
    if (cp >= 0x2460 && cp <= 0x24ff) return false; // círculos
    if (cp >= 0xff00 && cp <= 0xffef) return false; // ancho completo
    if (cp === 0x2605) return false; // ★
    return null; // sin probar
  }
  const gsCharState = (ch) => gsHeur(ch.codePointAt(0));
  function gsFieldState(text) {
    let unk = false;
    for (const ch of Array.from(text)) {
      const st = gsCharState(ch);
      if (st === false) return false;
      if (st === null) unk = true;
    }
    return unk ? null : true;
  }
  const GS_ACC = {
    A: 'Å',
    C: 'Ç',
    D: 'Ð',
    E: 'Ê',
    I: 'Î',
    N: 'Ñ',
    O: 'Ö',
    U: 'Ü',
    Y: 'Ý',
    B: 'ß',
    S: '§',
    a: 'å',
    c: 'ç',
    d: 'ð',
    e: 'ë',
    i: 'ï',
    n: 'ñ',
    o: 'ö',
    u: 'ü',
    y: 'ÿ',
    b: 'ß',
    s: '§',
  };
  const GS_LX = {
    A: '\u019B',
    B: 'Ƀ',
    C: 'Ƈ',
    D: 'Đ',
    E: 'Ɇ',
    F: 'Ƒ',
    G: 'Ǥ',
    H: 'Ħ',
    I: 'Ɩ',
    J: 'Ɉ',
    K: 'Ƙ',
    L: 'Ⱡ',
    M: 'Ɯ',
    N: 'Ǹ',
    O: 'Ø',
    P: 'Ƥ',
    Q: 'Q',
    R: 'Ɽ',
    S: 'Ƨ',
    T: 'Ƭ',
    U: 'Ʉ',
    V: 'Ʋ',
    W: 'Ŵ',
    X: 'Ẍ',
    Y: 'Ɏ',
    Z: 'Ƶ',
  };
  const GS_LXL = {
    a: 'ⱥ',
    b: 'ƀ',
    c: 'ȼ',
    d: 'đ',
    e: 'ɇ',
    f: 'ƒ',
    g: 'ǥ',
    h: 'ħ',
    i: 'ı',
    j: 'ɉ',
    k: 'ƙ',
    l: 'ł',
    m: 'ṁ',
    n: 'ñ',
    o: 'ø',
    p: 'ƥ',
    q: 'ɋ',
    r: 'ɍ',
    s: 'ƨ',
    t: 'ŧ',
    u: 'ū',
    v: 'ṽ',
    w: 'ŵ',
    x: 'ẋ',
    y: 'ɏ',
    z: 'ƶ',
  };
  const GS_CJK = {
    A: '卂',
    B: '乃',
    C: '匚',
    D: '刀',
    E: '乇',
    F: '下',
    G: '厶',
    H: '卄',
    I: '工',
    J: '丁',
    K: '长',
    L: '乚',
    M: '从',
    N: '几',
    O: '口',
    P: '卩',
    R: '尺',
    S: '丂',
    T: '丅',
    U: '凵',
    W: '山',
    X: '乂',
    Y: '丫',
    Z: '乙',
  };
  GS_STYLES.push(
    {
      id: 'acc',
      n: ['Acentos', 'Accents'],
      fn: (x) =>
        Array.from(x)
          .map((c) => GS_ACC[c] || c)
          .join(''),
    },
    { id: 'dots', n: ['Con puntos', 'Dotted'], fn: (x) => Array.from(x).join('·') },
    { id: 'sp', n: ['Espaciado', 'Spaced'], fn: (x) => Array.from(x).join(' ') },
    { id: 'cross', n: ['Con cruces', 'Crossed'], fn: (x) => Array.from(x).join('×') },
    {
      id: 'lx',
      n: ['Latin extendido', 'Extended Latin'],
      fn: (x) =>
        Array.from(x)
          .map((c) => (c === 'l' ? 'ł' : GS_LX[c.toUpperCase()] || c))
          .join(''),
    },
    {
      id: 'lxl',
      n: ['Latin barrado (minúsculas)', 'Barred Latin (lowercase)'],
      fn: (x) =>
        Array.from(x)
          .map((c) => GS_LXL[c] || GS_LX[c] || c)
          .join(''),
    },
    {
      id: 'cjk',
      n: ['Trazos CJK', 'CJK strokes'],
      fn: (x) =>
        Array.from(x)
          .map((c) => GS_CJK[c.toUpperCase()] || c)
          .join(''),
    },
    {
      id: 'mixc',
      n: ['Mezcla CJK + Latin', 'CJK + Latin mix'],
      fn: (x) =>
        Array.from(x)
          .map((c, i) => {
            const u = c.toUpperCase();
            return (i % 2 ? GS_LX[u] : GS_CJK[u]) || c;
          })
          .join(''),
    },
  );
  GS_DECOS.push(
    { id: 'cur', l: '¤', r: '¤' },
    { id: 'mul', l: '×', r: '×' },
    { id: 'mid', l: '·', r: '·' },
    { id: 'deg', l: '°', r: '°' },
    { id: 'sec', l: '§', r: '§' },
    { id: 'bar', l: '¦', r: '¦' },
    { id: 'inv', l: '¡', r: '!' },
    { id: 'br3', l: '「', r: '」' },
    { id: 'br4', l: '《', r: '》' },
    { id: 'br5', l: '〖', r: '〗' },
    { id: 'br6', l: '〔', r: '〕' },
    { id: 'br7', l: '〈', r: '〉' },
    { id: 'brL', l: '『', r: '' },
    { id: 'brR', l: '', r: '』' },
  );
  const gsMark = (st) => (st === true ? '✓' : st === false ? '✗' : '?');
  const genWin = createModuleWindow('gen', 'modGen', (body, A) => {
    const o = settings.gen;
    const fonts = gsFonts(),
      inp0 = gsNameInput();
    const max = GS_MAX;
    if (A) {
      const toggle = (label, key) => {
        const r = el('div', 'sw-row');
        r.appendChild(el('span', '', label));
        r.appendChild(el('div', 'sw-check' + (GX[key] ? ' on' : '')));
        r.onclick = () => {
          GX[key] = !GX[key];
          gxSave();
          genWin.render();
        };
        return r;
      };
      body.appendChild(toggle(t('gnOnly'), 'only'));
      const fam = gsFirstFamily(fonts.input);
      body.appendChild(
        el(
          'div',
          'sw-note',
          t('gnFont') +
            ': ' +
            (fam || t('gnFontUnknown')) +
            (fonts.list && gsFirstFamily(fonts.list) !== fam ? ' · ' + gsFirstFamily(fonts.list) : '') +
            ' · ' +
            t('gnLimit') +
            ': ' +
            (max ? max + ' ' + t('gnChars') : t('gnNoLimit')),
        ),
      );
      body.appendChild(el('div', 'sw-note', t('gnData')));
      body.appendChild(el('div', 'sw-note', t('gnNote')));
      return;
    }
    const box = el('div', 'sw-box');
    box.appendChild(el('div', 'sw-label', t('gnName')));
    const input = el('input', 'sw-input');
    input.type = 'text';
    input.spellcheck = false;
    input.maxLength = 40;
    input.value = o.text;
    const row = el('div', 'sw-btns');
    row.style.marginTop = '6px';
    const fromField = el('button', 'sw-btn', t('gnFromField'));
    fromField.onclick = () => {
      const f = gsNameInput();
      o.text = f ? decodeEntities(f.value).slice(0, 40) : '';
      saveSettings();
      genWin.render();
    };
    const rnd = el('button', 'sw-btn', t('gnRandom'));
    rnd.onclick = () => {
      const text = o.text.trim() || 'Ab';
      const sts = GS_STYLES.filter((st) => !GX.only || gsFieldState(st.fn(text)) !== false),
        dcs = GS_DECOS.filter((d) => !GX.only || gsFieldState(d.l + d.r) !== false);
      GS.rand = {
        st: sts[Math.floor(Math.random() * sts.length)] || GS_STYLES[0],
        d: dcs[Math.floor(Math.random() * dcs.length)] || GS_DECOS[0],
      };
      genWin.render();
    };
    row.appendChild(fromField);
    row.appendChild(rnd);
    box.appendChild(input);
    box.appendChild(row);
    body.appendChild(box);
    const dRow = el('div', 'sw-row static');
    dRow.appendChild(el('span', '', t('gnDeco')));
    const sel = el('select', 'sw-input sw-mini');
    GS_DECOS.forEach((d) =>
      sel.appendChild(
        sndOption(
          d.id === 'none' ? t('gnNone') : d.l + ' … ' + d.r + '  ' + gsMark(gsFieldState(d.l + d.r)),
          d.id,
        ),
      ),
    );
    sel.value = o.deco;
    sel.onchange = () => {
      o.deco = sel.value;
      saveSettings();
      genWin.render();
    };
    dRow.appendChild(sel);
    body.appendChild(dRow);
    if (GS.msg) body.appendChild(el('div', GS.ok ? 'sw-note' : 'sw-err', GS.msg));
    const list = el('div');
    const previewFont = fonts.input || 'inherit';
    const addRow = (label, text, highlight) => {
      const code = gsOut(text),
        len = gsLen(code);
      const r = el('div', 'sw-row static' + (highlight ? ' gn-rand' : ''));
      const prev = el('span', 'gn-prev', text);
      prev.style.fontFamily = previewFont;
      prev.title = label + '\n' + code;
      r.appendChild(prev);
      const meta = el('span', 'gn-meta' + (max && len > max ? ' bad' : ''), len + (max ? '/' + max : ''));
      if (max && len > max) meta.title = t('gnTooLong');
      r.appendChild(meta);
      const stt = gsFieldState(text);
      const ic = el('span', 'gn-ic', gsMark(stt));
      ic.title = stt === true ? t('gnOkF') : stt === false ? t('gnBad') : t('gnUnknown');
      ic.style.color = stt === true ? '#7be07b' : stt === false ? '#ff8a80' : '#ffc928';
      r.appendChild(ic);
      const use = el('button', 'sw-btn', t('gnUse'));
      use.onclick = () => gsApply(code);
      const cp = el('button', 'sw-btn', t('gnCopy'));
      cp.onclick = async () => {
        const ok = await copyText(code);
        cp.textContent = ok ? t('gnCopied') : '✕';
        setTimeout(() => {
          cp.textContent = t('gnCopy');
        }, 1200);
      };
      r.appendChild(use);
      r.appendChild(cp);
      list.appendChild(r);
    };
    const render = () => {
      list.innerHTML = '';
      const text = o.text.trim();
      if (!text) {
        list.appendChild(el('div', 'sw-note', t('gnEmpty')));
        return;
      }
      if (GS.rand) addRow(gsStyleName(GS.rand.st), GS.rand.d.l + GS.rand.st.fn(text) + GS.rand.d.r, true);
      let hidden = 0;
      GS_STYLES.forEach((st) => {
        const out = gsBuild(st, text);
        if (GX.only && gsFieldState(out) === false) {
          hidden++;
          return;
        }
        addRow(gsStyleName(st), out, false);
      });
      if (hidden) list.appendChild(el('div', 'sw-note', t('gnHiddenN')(hidden)));
    };
    input.oninput = () => {
      o.text = input.value;
      saveSettings();
      render();
    };
    body.appendChild(el('div', 'sw-sec', t('gnStyles')));
    body.appendChild(list);
    render();
  });
  registerModule({
    id: 'gen',
    category: { id: 'emoji', order: 2, label: () => t('catEmoji') },
    name: () => t('modGen'),
    isOpen: () => genWin.isOpen(),
    toggle: () => genWin.toggle(),
  });
  // ── Humo custom: ventana del menú ──
  Object.assign(I18N.es, {
    modHumo: 'Partículas custom',
    gnData:
      'Datos medidos en el campo de nombre: límite de 37 caracteres; acepta hasta U+024F (Latin extendido B incluido) y rechaza desde U+0250 (IPA), letras matemáticas, círculos, ancho completo, ★ y emojis. Los marcados con «?» no se han probado.',
  });
  Object.assign(I18N.en, {
    modHumo: 'Custom particles',
    gnData:
      'Measured on the name field: 37-character limit; accepts up to U+024F (Latin Extended-B included) and rejects from U+0250 (IPA), math letters, circled, fullwidth, ★ and emojis. Characters marked “?” have not been tested.',
  });
  const hs = (es, en) => (settings.lang === 'es' ? es : en);
  const HMV = {
    cv: null,
    rawBlob: null,
    rawBmp: null,
    token: 0,
    drag: null,
    cache: { key: '', bmp: null },
    grid: 0,
    orig: false,
    msg: '',
    timer: 0,
  };
  function hmSave() {
    clearTimeout(HMV.timer);
    HMV.timer = setTimeout(() => {
      HM.log = LG.recolor;
      try {
        localStorage.setItem(HM_KEY, JSON.stringify(HM));
      } catch (e) {
        HMV.msg = hs(
          'Imagen demasiado grande para guardarse: se perderá al recargar.',
          'Image too big to save: it will be lost on reload.',
        );
      }
      try {
        if (hmChan) hmChan.postMessage(JSON.parse(JSON.stringify(HM)));
      } catch (e) {}
    }, 300);
  }
  async function hmPreview() {
    const cv = HMV.cv;
    if (!cv || !cv.isConnected) return;
    const my = ++HMV.token;
    try {
      if (!HMV.rawBlob) {
        const r = await fetch('/img/particles.webp?humoRaw=1');
        HMV.rawBlob = await r.blob();
        HMV.rawBmp = await createImageBitmap(HMV.rawBlob);
      }
      if (cv.width !== HMV.rawBmp.width || cv.height !== HMV.rawBmp.height) {
        cv.width = HMV.rawBmp.width;
        cv.height = HMV.rawBmp.height;
      }
      let shown = HMV.rawBmp;
      if (!HMV.orig) {
        if (typeof W.__humoModify !== 'function') throw new Error('parche no instalado');
        const key = JSON.stringify([
          HM.mode,
          HM.all,
          HM.regions,
          HM.color,
          HM.gain,
          HM.alphaMul,
          HM.imageId,
          HM.imageMode,
          HM.tintImage,
          HM.fill,
        ]);
        if (HMV.cache.key !== key || !HMV.cache.bmp) {
          const res = await W.__humoModify(new Response(HMV.rawBlob), HM);
          HMV.cache = { key, bmp: await createImageBitmap(await res.blob()) };
        }
        shown = HMV.cache.bmp;
      }
      if (my !== HMV.token) return;
      const g = cv.getContext('2d');
      g.clearRect(0, 0, cv.width, cv.height);
      g.drawImage(shown, 0, 0);
      const sc = cv.getBoundingClientRect().width / cv.width || 1;
      g.lineWidth = 1.5 / sc;
      if (HMV.grid > 0) {
        g.strokeStyle = 'rgba(255,255,0,.35)';
        for (let x = 0; x < cv.width; x += HMV.grid) {
          g.beginPath();
          g.moveTo(x + 0.5, 0);
          g.lineTo(x + 0.5, cv.height);
          g.stroke();
        }
        for (let y = 0; y < cv.height; y += HMV.grid) {
          g.beginPath();
          g.moveTo(0, y + 0.5);
          g.lineTo(cv.width, y + 0.5);
          g.stroke();
        }
      }
      g.strokeStyle = '#0f0';
      g.fillStyle = '#0f0';
      g.font = 12 / sc + 'px monospace';
      HM.regions.forEach(([x, y, w, h], i) => {
        g.strokeRect(x, y, w, h);
        g.fillText('#' + (i + 1), x + 3 / sc, y + 13 / sc);
      });
      if (HMV.drag) {
        g.strokeStyle = '#f0f';
        g.strokeRect(HMV.drag.x, HMV.drag.y, HMV.drag.w, HMV.drag.h);
      }
    } catch (e) {
      HMV.msg = hs('No pude cargar la vista previa: ', 'Could not load the preview: ') + e.message;
    }
  }
  const hmPos = (e) => {
    const cv = HMV.cv,
      r = cv.getBoundingClientRect();
    return [
      Math.max(0, Math.min(cv.width, ((e.clientX - r.left) * cv.width) / r.width)),
      Math.max(0, Math.min(cv.height, ((e.clientY - r.top) * cv.height) / r.height)),
    ];
  };
  window.addEventListener('mousemove', (e) => {
    const d = HMV.drag;
    if (!d || !HMV.cv) return;
    const [x, y] = hmPos(e);
    d.x = Math.min(d.sx, x);
    d.y = Math.min(d.sy, y);
    d.w = Math.abs(x - d.sx);
    d.h = Math.abs(y - d.sy);
    hmPreview();
  });
  window.addEventListener('mouseup', () => {
    const d = HMV.drag;
    if (!d) return;
    HMV.drag = null;
    let { x, y, w, h } = d;
    const gr = HMV.grid;
    if (gr > 0) {
      const x2 = Math.ceil((x + w) / gr) * gr,
        y2 = Math.ceil((y + h) / gr) * gr;
      x = Math.floor(x / gr) * gr;
      y = Math.floor(y / gr) * gr;
      w = x2 - x;
      h = y2 - y;
    }
    if (w >= 2 && h >= 2) {
      HM.regions.push([Math.round(x), Math.round(y), Math.round(w), Math.round(h)]);
      HM.all = false;
      hmSave();
      humoWin.render();
    } else hmPreview();
  });
  const humoWin = createModuleWindow('humo', 'modHumo', (body) => {
    // Mismo formato que Combinar sombreros / Recolor arma / Pegatinas: izquierda = vista previa, derecha = secciones plegables
    const sp = nxSplit(body);
    const row = (parent, label, on, fn, save) => {
      const r = el('div', 'sw-row');
      r.appendChild(el('span', '', label));
      r.appendChild(el('div', 'sw-check' + (on ? ' on' : '')));
      r.onclick = () => {
        fn();
        if (save !== false) hmSave();
        humoWin.render();
      };
      parent.appendChild(r);
    };
    const range = (parent, label, key, min, max, step, fmt, after) => {
      const box = el('div', 'sw-range'),
        head = el('div', 'sw-range-head');
      head.appendChild(el('span', '', label));
      const val = el('b', '', fmt(HM[key]));
      head.appendChild(val);
      const inp = el('input');
      inp.type = 'range';
      inp.min = String(min);
      inp.max = String(max);
      inp.step = String(step);
      inp.value = String(HM[key]);
      inp.oninput = () => {
        HM[key] = +inp.value;
        val.textContent = fmt(HM[key]);
        hmSave();
        if (after) after();
        hmPreview();
      };
      box.appendChild(head);
      box.appendChild(inp);
      parent.appendChild(box);
    };
    const select = (parent, label, opts, get, set) => {
      const r = el('div', 'sw-row static');
      r.appendChild(el('span', '', label));
      const sel = el('select', 'sw-input sw-mini');
      opts.forEach(([txt, v]) => sel.appendChild(sndOption(txt, v)));
      sel.value = get();
      sel.onchange = () => {
        set(sel.value);
        hmSave();
        humoWin.render();
      };
      r.appendChild(sel);
      parent.appendChild(r);
    };

    // ── izquierda: vista previa del atlas (arrastra para marcar regiones) ──
    sp.left.appendChild(el('div', 'sw-label', hs('Vista previa del atlas', 'Atlas preview')));
    const view = el('div', 'nx-view'),
      cw = el('div');
    cw.style.cssText = 'overflow:auto;max-height:300px;';
    const cv = el('canvas');
    cv.width = HMV.rawBmp ? HMV.rawBmp.width : 256;
    cv.height = HMV.rawBmp ? HMV.rawBmp.height : 256;
    cv.style.cssText =
      'display:block;width:' +
      HM.zoom * 100 +
      '%;background:repeating-conic-gradient(#555 0 25%,#777 0 50%) 0 0/16px 16px;cursor:crosshair;image-rendering:pixelated';
    cv.onmousedown = (e) => {
      const [x, y] = hmPos(e);
      HMV.drag = { sx: x, sy: y, x, y, w: 0, h: 0 };
      e.preventDefault();
    };
    HMV.cv = cv;
    cw.appendChild(cv);
    view.appendChild(cw);
    sp.left.appendChild(view);
    range(
      sp.left,
      'Zoom',
      'zoom',
      1,
      8,
      0.5,
      (v) => v + 'x',
      () => {
        if (HMV.cv) HMV.cv.style.width = HM.zoom * 100 + '%';
      },
    );
    row(
      sp.left,
      hs('Ver el atlas original', 'Show the original atlas'),
      HMV.orig,
      () => {
        HMV.orig = !HMV.orig;
      },
      false,
    );
    sp.left.appendChild(
      el(
        'div',
        'sw-note',
        hs(
          'Sin regiones, tu imagen reemplaza todas las figuras. Arrastra para cambiar solo algunas.',
          'With no regions, your image replaces every shape. Drag to change only some.',
        ),
      ),
    );
    if (HMV.msg) sp.left.appendChild(el('div', 'sw-err', HMV.msg));

    // ── derecha: ajustes ──
    nxSec(sp.right, 'hm-main', hs('Partículas', 'Particles'), (b) => {
      row(b, hs('Activar partículas custom', 'Enable custom particles'), HM.on, () => {
        HM.on = !HM.on;
      });
      select(
        b,
        hs('Modo', 'Mode'),
        [
          [hs('Recolorear las originales', 'Tint the originals'), 'tint'],
          [hs('Usar mi imagen', 'Use my image'), 'image'],
        ],
        () => HM.mode,
        (v) => {
          HM.mode = v;
        },
      );
      if (HM.mode === 'tint')
        row(
          b,
          hs(
            'Todo el atlas (si no, solo las regiones marcadas)',
            'Whole atlas (otherwise only marked regions)',
          ),
          HM.all,
          () => {
            HM.all = !HM.all;
          },
        );
    });
    if (HM.mode !== 'tint')
      nxSec(sp.right, 'hm-img', hs('Imagen', 'Image'), (b) => {
        const file = el('input');
        file.type = 'file';
        file.accept = 'image/*';
        file.style.display = 'none';
        b.appendChild(file);
        file.onchange = async () => {
          const f = file.files && file.files[0];
          file.value = '';
          if (!f) return;
          try {
            const bmp = await createImageBitmap(f),
              sc = Math.min(1, 512 / Math.max(bmp.width, bmp.height));
            const c = document.createElement('canvas');
            c.width = Math.max(1, Math.round(bmp.width * sc));
            c.height = Math.max(1, Math.round(bmp.height * sc));
            const cx = c.getContext('2d', { willReadFrequently: true });
            cx.drawImage(bmp, 0, 0, c.width, c.height);
            const px = cx.getImageData(0, 0, c.width, c.height).data;
            let x0 = c.width,
              y0 = c.height,
              x1 = -1,
              y1 = -1;
            for (let y = 0; y < c.height; y++)
              for (let x = 0; x < c.width; x++)
                if (px[(y * c.width + x) * 4 + 3] > 16) {
                  x0 = Math.min(x0, x);
                  y0 = Math.min(y0, y);
                  x1 = Math.max(x1, x);
                  y1 = Math.max(y1, y);
                }
            if (x1 < 0) {
              HMV.msg = hs('La imagen está totalmente transparente.', 'The image is fully transparent.');
              humoWin.render();
              return;
            }
            const cut = document.createElement('canvas');
            cut.width = x1 - x0 + 1;
            cut.height = y1 - y0 + 1;
            cut.getContext('2d').drawImage(c, x0, y0, cut.width, cut.height, 0, 0, cut.width, cut.height);
            HM.image = cut.toDataURL('image/png');
            HM.imageId++;
            HM.mode = 'image';
            HM.imageMode = 'replace';
            HM.on = true;
            HMV.orig = false;
            HMV.msg = '';
            hmSave();
          } catch (e) {
            HMV.msg = hs('No pude leer esa imagen.', 'Could not read that image.');
          }
          humoWin.render();
        };
        rcButtons(b, [
          [hs('Subir imagen…', 'Upload image…'), () => file.click()],
          [
            hs('Quitar imagen', 'Remove image'),
            () => {
              HM.image = null;
              HM.imageId++;
              hmSave();
              humoWin.render();
            },
          ],
        ]);
        b.appendChild(
          el(
            'div',
            'sw-note',
            HM.image ? hs('Imagen cargada.', 'Image loaded.') : hs('Aún no hay imagen.', 'No image yet.'),
          ),
        );
        select(
          b,
          hs('Cómo usarla', 'How to use it'),
          [
            [hs('Reemplazar la figura al 100%', 'Replace the shape 100%'), 'replace'],
            [hs('Recortar con la forma original', 'Clip to the original shape'), 'mask'],
          ],
          () => HM.imageMode,
          (v) => {
            HM.imageMode = v;
          },
        );
        row(b, hs('Teñir con el color', 'Tint with the color'), HM.tintImage, () => {
          HM.tintImage = !HM.tintImage;
        });
      });
    nxSec(sp.right, 'hm-look', hs('Color y ajustes', 'Color and settings'), (b) => {
      const cr = el('div', 'sw-row static');
      cr.appendChild(el('span', '', 'Color'));
      const ci = el('input', 'rc-color');
      ci.type = 'color';
      ci.value = '#' + HM.color.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
      ci.oninput = () => {
        HM.color = [1, 3, 5].map((i) => parseInt(ci.value.slice(i, i + 2), 16));
        hmSave();
        hmPreview();
      };
      cr.appendChild(ci);
      b.appendChild(cr);
      range(b, hs('Brillo', 'Brightness'), 'gain', 0.2, 2.5, 0.05, (v) => (+v).toFixed(2));
    });
    nxSec(sp.right, 'hm-reg', hs('Regiones', 'Regions'), (b) => {
      const gr = el('div', 'sw-row static');
      gr.appendChild(el('span', '', hs('Cuadrícula px', 'Grid px')));
      const gi = el('input', 'sw-input');
      gi.type = 'number';
      gi.min = '0';
      gi.max = '512';
      gi.value = String(HMV.grid);
      gi.style.width = '70px';
      gi.onchange = () => {
        HMV.grid = Math.max(0, +gi.value || 0);
        hmPreview();
      };
      gr.appendChild(gi);
      b.appendChild(gr);
      if (!HM.regions.length)
        b.appendChild(el('div', 'sw-note', hs('Sin regiones marcadas.', 'No regions marked.')));
      HM.regions.forEach((r, i) => {
        const rw = el('div', 'sw-row static');
        rw.appendChild(el('span', 'sw-snd', '#' + (i + 1) + '  ' + r.join(', ')));
        const x = el('button', 'sw-x2', '✕');
        x.onclick = () => {
          HM.regions.splice(i, 1);
          hmSave();
          humoWin.render();
        };
        rw.appendChild(x);
        b.appendChild(rw);
      });
      rcButtons(b, [
        [
          hs('Borrar regiones', 'Clear regions'),
          () => {
            HM.regions = [];
            hmSave();
            humoWin.render();
          },
        ],
      ]);
    });
    nxSec(sp.right, 'hm-act', hs('Aplicar', 'Apply'), (b) => {
      rcButtons(b, [[hs('Recargar página', 'Reload page'), () => W.location.reload()]]);
      b.appendChild(
        el(
          'div',
          'sw-note',
          hs(
            'Solo lo ves tú. Los cambios se aplican en la próxima carga del atlas (recarga la página o entra a otra partida).',
            'Only you see it. Changes apply the next time the atlas loads (reload the page or join another match).',
          ),
        ),
      );
    });
    setTimeout(hmPreview, 0);
  });
  registerModule({
    id: 'humo',
    category: { id: 'other', order: 4, label: () => t('catOther') },
    name: () => t('modHumo'),
    isOpen: () => humoWin.isOpen(),
    toggle: () => humoWin.toggle(),
  });
  // ── Historial de partidas (antes un script aparte): botón en el panel social + popup con el estilo del juego ──
  const HIST = (function () {
    'use strict';
    const L = (es, en) => (settings && settings.lang === 'en' ? en : es);

    // ---------------------------------------------------------------
    // CONFIGURACIÓN
    // ---------------------------------------------------------------
    const STORAGE_KEY = 'ss_game_history_v1';
    const MAX_ENTRIES = 1000;
    const MIN_DURATION_SEC = 5;
    const POLL_MS = 1000;

    // Respaldo: si la lectura silenciosa no encuentra código tras AUTO_DELAY_MS, el script
    // pulsa "Share Link", lee el popup (invisible) y lo cierra. Pon false para ser 100% silencioso.
    const AUTO_OPEN_SHARE = false;
    const AUTO_DELAY_MS = 4000; // espera tras entrar a la partida
    const AUTO_MAX_TRIES = 3;

    // Si vuelves a la misma sala (mismo código) en menos de este tiempo, por ejemplo tras abrir
    // el inventario, se continúa el mismo registro en vez de crear uno nuevo.
    const RESUME_MS = 30 * 60 * 1000;

    const SELECTORS = {
      // El menú lateral lleva la clase "in-game" mientras estás en una partida.
      inGame: '#screens-menu.in-game',
      // Código para compartir (popup "Don't Go Alone!").
      code: '#shareLinkPopup h1',
      shareButton: 'button[title="Share Link"]',
      shareClose: '#shareLinkPopup .popup_close',
      // Pendientes: dime qué elemento los muestra y los configuro.
      // Panel de la partida: pares <h5>Map</h5><p>…</p> y <h5>Server</h5><p>…</p>
      info: '#serverAndMapInfo',
      mode: null,
      player: '#playerName, input[name="playerName"]',
    };

    // ---------------------------------------------------------------
    // ALMACENAMIENTO
    // ---------------------------------------------------------------
    // El historial se guarda en DOS sitios a la vez: el almacenamiento de Tampermonkey (compartido entre todos los
    // dominios del juego) y localStorage (sobrevive aunque reinstales/cambies el script). Al leer se unen los dos,
    // así que si uno se pierde, se recupera desde el otro. Nunca se sobrescribe con una lista vacía por un fallo de lectura.
    let lastGood = null; // última lista leída/guardada correctamente (respaldo en memoria)
    function parseList(raw) {
      try {
        const d = JSON.parse(raw);
        return Array.isArray(d) ? d : null;
      } catch (e) {
        return null;
      }
    }
    function readGMList() {
      try {
        return typeof GM_getValue === 'function' ? parseList(GM_getValue(STORAGE_KEY, '[]')) : null;
      } catch (e) {
        return null;
      }
    }
    function readLSList() {
      try {
        const r = localStorage.getItem(STORAGE_KEY);
        return r ? parseList(r) : [];
      } catch (e) {
        return null;
      }
    }
    function mergeLists(a, b) {
      const map = new Map();
      [a, b].forEach((list) =>
        (list || []).forEach((g) => {
          if (!g || !g.id) return;
          const old = map.get(g.id);
          if (!old || (g.endedAt || 0) >= (old.endedAt || 0)) map.set(g.id, g);
        }),
      );
      return [...map.values()].sort((x, y) => (x.startedAt || 0) - (y.startedAt || 0));
    }
    function load() {
      const a = readGMList(),
        b = readLSList();
      if (a === null && b === null) {
        console.warn('[SS History] No se pudo leer el historial; se usa la copia en memoria');
        return lastGood ? lastGood.slice() : [];
      }
      const list = mergeLists(a, b);
      if (!list.length && lastGood && lastGood.length) {
        // alguien vació el almacenamiento por fuera: se restaura
        console.warn('[SS History] El almacenamiento apareció vacío; se restaura la copia en memoria');
        save(lastGood);
        return lastGood.slice();
      }
      lastGood = list;
      return list.slice();
    }

    function save(list) {
      const data = list.slice(-MAX_ENTRIES);
      const raw = JSON.stringify(data);
      let ok = false;
      try {
        if (typeof GM_setValue === 'function') {
          GM_setValue(STORAGE_KEY, raw);
          ok = true;
        }
      } catch (e) {
        console.warn('[SS History] GM no guardó el historial', e);
      }
      try {
        localStorage.setItem(STORAGE_KEY, raw);
        ok = true;
      } catch (e) {
        console.warn('[SS History] localStorage no guardó el historial', e);
      }
      if (ok) lastGood = data;
    }

    // ---------------------------------------------------------------
    // MINIATURAS FIJAS: la imagen del mapa se copia (como miniatura) en el momento de guardar la partida.
    // Así cada partida conserva SU imagen aunque el juego cambie la del mapa después.
    // ---------------------------------------------------------------
    const THUMB_KEY = 'ss_game_history_thumbs_v1';
    const THUMB_MAX = 400;
    let thumbs = null;
    const thumbBusy = {};
    function loadThumbs() {
      if (thumbs) return thumbs;
      const read = (fn) => {
        try {
          const o = JSON.parse(fn());
          return o && typeof o === 'object' && !Array.isArray(o) ? o : {};
        } catch (e) {
          return {};
        }
      };
      const a = typeof GM_getValue === 'function' ? read(() => GM_getValue(THUMB_KEY, '{}')) : {};
      const b = read(() => localStorage.getItem(THUMB_KEY) || '{}');
      thumbs = Object.assign({}, b, a);
      return thumbs;
    }
    function saveThumbs() {
      const t = loadThumbs();
      const keys = Object.keys(t);
      if (keys.length > THUMB_MAX) {
        // se conservan solo las que usa alguna partida guardada
        const used = new Set();
        load().forEach((g) => {
          Object.values(g.imgs || {}).forEach((u) => used.add(u));
          if (g.mapImage) used.add(g.mapImage);
        });
        keys.forEach((k) => {
          if (!used.has(k) && Object.keys(t).length > THUMB_MAX) delete t[k];
        });
      }
      const raw = JSON.stringify(t);
      try {
        if (typeof GM_setValue === 'function') GM_setValue(THUMB_KEY, raw);
      } catch (e) {
        console.warn('[SS History] GM no guardó las miniaturas', e);
      }
      try {
        localStorage.setItem(THUMB_KEY, raw);
      } catch (e) {
        /* localStorage lleno: queda la copia de GM */
      }
    }
    function snapshotImage(url) {
      if (!url || /^data:/.test(url)) return;
      const t = loadThumbs();
      if (t[url] || thumbBusy[url]) return; // ya hay copia de ESTA imagen: no se vuelve a descargar
      thumbBusy[url] = true;
      fetch(url)
        .then((r) => r.blob())
        .then((b) => createImageBitmap(b))
        .then((bmp) => {
          const w = 128,
            h = Math.max(1, Math.round((128 * bmp.height) / bmp.width));
          const cv = document.createElement('canvas');
          cv.width = w;
          cv.height = h;
          cv.getContext('2d').drawImage(bmp, 0, 0, w, h);
          t[url] = cv.toDataURL('image/jpeg', 0.75);
          saveThumbs();
          renderIfOpen();
        })
        .catch((e) => {
          console.warn('[SS History] no pude copiar la imagen del mapa', e);
        })
        .finally(() => {
          delete thumbBusy[url];
        });
    }
    const frozen = (url) => (url && loadThumbs()[url]) || url;

    // ---------------------------------------------------------------
    // DETECCIÓN
    // ---------------------------------------------------------------
    let current = null; // partida en curso
    let pendingCode = null; // código visto antes/durante la partida
    let staleCode = null; // código de la partida anterior que puede seguir en el DOM
    let lastEnded = null; // última partida cerrada (para poder retomarla)
    let lastState = { inGame: false, code: null };

    function readText(selector) {
      if (!selector) return null;
      try {
        const el = document.querySelector(selector);
        if (!el) return null;
        const v = 'value' in el && el.value ? el.value : el.textContent;
        return (v || '').trim() || null;
      } catch (e) {
        return null;
      }
    }

    // Lee el código solo si el popup está visible; devuelve null si no existe u está oculto
    function readCode() {
      try {
        const el = document.querySelector(SELECTORS.code);
        if (!el) return null;
        if (typeof el.getClientRects === 'function' && el.getClientRects().length === 0) return null;
        return (el.textContent || '').trim() || null;
      } catch (e) {
        return null;
      }
    }

    // Lectura silenciosa: el juego guarda el código en su estado interno
    // (vueApp._.data.game.shareLinkPopup). No toca ningún botón ni popup.
    function readStateCode() {
      try {
        const w = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
        const g = w.vueApp && w.vueApp._ && w.vueApp._.data && w.vueApp._.data.game;
        const popup = g && g.shareLinkPopup;
        if (!popup) return null;
        if (typeof popup.code === 'string' && popup.code.trim()) return popup.code.trim();
        if (typeof popup.url === 'string') {
          const m = popup.url.match(/#([^#\s]+)$/);
          if (m) return decodeURIComponent(m[1]);
        }
      } catch (e) {
        /* ignorar */
      }
      return null;
    }

    // Lee el panel de la partida: título (Map / Server) + valor
    function readDomInfo() {
      const out = { map: null, server: null };
      try {
        const box = document.querySelector(SELECTORS.info);
        if (!box) return out;
        if (typeof box.getClientRects === 'function' && box.getClientRects().length === 0) return out;
        for (const h of box.querySelectorAll('h5')) {
          const label = (h.textContent || '').trim().toLowerCase();
          const val = h.nextElementSibling;
          const text = val ? (val.textContent || '').trim() : '';
          if (!text) continue;
          if (label === 'map') out.map = text;
          else if (label === 'server') out.server = text;
        }
      } catch (e) {
        /* ignorar */
      }
      return out;
    }

    // Estado interno del juego (vueApp._.data.game) y lista de mapas (vueApp._.data.maps)
    function pageData() {
      try {
        const w = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
        return (w.vueApp && w.vueApp._ && w.vueApp._.data) || null;
      } catch (e) {
        return null;
      }
    }

    // Mapa y servidor: primero el panel de la pantalla, y si no está, el estado interno
    function readGameInfo() {
      const out = readDomInfo();
      try {
        const d = pageData();
        const g = d && d.game;
        if (g && g.on) {
          if (!out.map && typeof g.mapName === 'string' && g.mapName.trim()) out.map = g.mapName.trim();
          if (!out.server && typeof g.serverName === 'string' && g.serverName.trim())
            out.server = g.serverName.trim();
        }
      } catch (e) {
        /* ignorar */
      }
      return out;
    }

    // URL exacta de la imagen: /maps/<filename>.png?<hash>, según la lista de mapas del juego
    function mapImageFromState(name) {
      try {
        const d = pageData();
        const list = d && d.maps;
        if (!list || typeof list.length !== 'number') return null;
        const low = name.trim().toLowerCase();
        for (let i = 0; i < list.length; i++) {
          const m = list[i];
          if (m && typeof m.name === 'string' && m.filename && m.name.trim().toLowerCase() === low) {
            return `${location.origin}/maps/${m.filename}.png` + (m.hash ? `?${m.hash}` : '');
          }
        }
      } catch (e) {
        /* ignorar */
      }
      return null;
    }

    // Imagen del mapa: primero la lista del juego; si no, la que el propio juego ya cargó; si no, se prueban
    // nombres de archivo posibles y se guarda solo uno que realmente cargue.
    const imageCache = {}; // nombre -> url comprobada
    const imageTried = {}; // nombre -> momento del último intento fallido
    const imageProbing = {}; // nombre -> true mientras se prueba

    function slugCandidates(name) {
      const w = name
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter(Boolean);
      return [...new Set([w.join(''), w.join('-'), w.join('_')])].filter(Boolean);
    }

    function resolveMapImage(name, cb) {
      if (imageCache[name]) return cb(imageCache[name]);
      const fromState = mapImageFromState(name);
      if (fromState) {
        imageCache[name] = fromState;
        return cb(fromState);
      }
      if (imageProbing[name]) return;
      if (imageTried[name] && Date.now() - imageTried[name] < 30000) return;

      const slugs = slugCandidates(name);
      try {
        const hit = performance
          .getEntriesByType('resource')
          .map((e) => e.name)
          .find((u) => {
            const l = u.toLowerCase();
            return slugs.some((sl) => l.includes('/maps/' + sl + '.'));
          });
        if (hit) {
          imageCache[name] = hit;
          return cb(hit);
        }
      } catch (e) {
        /* ignorar */
      }

      const urls = slugs.map((sl) => `${location.origin}/maps/${sl}.png`);
      let i = 0;
      imageProbing[name] = true;
      const next = () => {
        if (i >= urls.length) {
          console.warn('[SS History] No se encontró imagen para el mapa "' + name + '". Probé:', urls);
          imageProbing[name] = false;
          imageTried[name] = Date.now();
          return;
        }
        const url = urls[i++];
        const img = new Image();
        img.onload = () => {
          imageProbing[name] = false;
          imageCache[name] = url;
          cb(url);
        };
        img.onerror = next;
        img.src = url;
      };
      next();
    }

    function isInGame() {
      try {
        return !!document.querySelector(SELECTORS.inGame);
      } catch (e) {
        return false;
      }
    }

    function startGame() {
      const sc = readStateCode();
      if (
        lastEnded &&
        lastEnded.code &&
        sc &&
        sc === lastEnded.code &&
        Date.now() - lastEnded.endedAt < RESUME_MS
      ) {
        current = lastEnded; // misma sala: se continúa el mismo registro
        lastEnded = null;
        staleCode = null;
        pendingCode = sc;
        persistCurrent();
        return;
      }
      current = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        code: pendingCode,
        host: location.host,
        startedAt: Date.now(),
        endedAt: null,
        durationSec: 0,
        map: null,
        maps: [],
        mapImage: null,
        server: null,
        mode: null,
        player: null,
      };
      persistCurrent();
    }

    function persistCurrent() {
      if (!current) return;
      current.endedAt = Date.now();
      current.durationSec = Math.round((current.endedAt - current.startedAt) / 1000);
      current.code = pendingCode || current.code;
      const info = readGameInfo();
      if (info.server) current.server = info.server;
      if (info.map) {
        current.imgs = current.imgs || {};
        if (current.map !== info.map) {
          current.map = info.map;
          current.maps = current.maps || [];
          if (current.maps[current.maps.length - 1] !== info.map) current.maps.push(info.map);
        }
        // IMAGEN FIJA: la partida se queda con la primera imagen que obtiene; nunca se reemplaza ni se agregan más.
        const hasImage = !!(current.mapImage || Object.keys(current.imgs).length);
        if (!hasImage) {
          const gameId = current.id,
            name = info.map;
          const setFixed = (url) => {
            if (!url || !current || current.id !== gameId) return;
            if (current.mapImage || Object.keys(current.imgs).length) return; // ya tiene una: se queda con esa
            current.imgs[name] = url;
            current.mapImage = url;
            persistCurrent();
          };
          const direct = mapImageFromState(name);
          if (direct) setFixed(direct);
          else resolveMapImage(name, setFixed);
        }
      }
      current.mode = readText(SELECTORS.mode) || current.mode;
      current.player = readText(SELECTORS.player) || current.player;

      Object.values(current.imgs || {}).forEach(snapshotImage);
      if (current.mapImage) snapshotImage(current.mapImage);
      const list = load();
      const i = list.findIndex((g) => g.id === current.id);
      if (i >= 0) list[i] = current;
      else list.push(current);
      save(list);
      renderIfOpen();
    }

    function endGame() {
      if (!current) return;
      persistCurrent();
      staleCode = current.code || staleCode;
      if (current.durationSec < MIN_DURATION_SEC) {
        const id = current.id;
        save(load().filter((g) => g.id !== id));
      }
      lastEnded = current.durationSec >= MIN_DURATION_SEC ? current : null;
      current = null;
      pendingCode = null;
      renderIfOpen();
    }

    // --- Obtención automática del código ---------------------------------
    let autoBusy = false;
    const autoState = {}; // id de partida -> { tries, last }

    function autoGrabCode() {
      if (!AUTO_OPEN_SHARE || autoBusy || !current || current.code) return;
      if (Date.now() - current.startedAt < AUTO_DELAY_MS) return;
      const st = autoState[current.id] || (autoState[current.id] = { tries: 0, last: 0 });
      if (st.tries >= AUTO_MAX_TRIES || Date.now() - st.last < 8000) return;

      const btn = document.querySelector(SELECTORS.shareButton);
      if (!btn) return; // todavía no existe: se reintenta en el siguiente ciclo

      const gameId = current.id;
      st.tries++;
      st.last = Date.now();
      autoBusy = true;
      document.documentElement.setAttribute('data-ss-autoshare', '1');
      btn.click();

      let n = 0;
      const finish = () => {
        try {
          const close = document.querySelector(SELECTORS.shareClose);
          if (close) close.click();
        } finally {
          document.documentElement.removeAttribute('data-ss-autoshare');
          autoBusy = false;
        }
      };
      const poll = () => {
        n++;
        const code = readCode();
        // Si repite el código anterior, se espera un poco a que el juego lo actualice
        if (code && (code !== staleCode || n >= 3)) {
          if (current && current.id === gameId) {
            pendingCode = code;
            current.code = code;
            persistCurrent();
          }
          finish();
        } else if (n >= 8) {
          finish();
        } else {
          setTimeout(poll, 250);
        }
      };
      setTimeout(poll, 250);
    }

    function tick() {
      const inGame = isInGame();
      let code = readStateCode() || readCode();
      if (!code)
        staleCode = null; // sin código visible: el próximo será nuevo
      else if (code === staleCode) code = null; // sobrante de la partida anterior: se ignora
      lastState = { inGame, code };

      if (code) {
        // Si cambia el código en plena partida, es otra sala
        if (current && current.code && current.code !== code) {
          endGame();
          pendingCode = code;
          startGame();
          return;
        }
        pendingCode = code;
      }

      if (inGame && !current) startGame();
      else if (!inGame && current) endGame();
      else if (current) persistCurrent();

      if (current) autoGrabCode();
      renderIfOpen();
    }

    setInterval(tick, POLL_MS);
    window.addEventListener('beforeunload', () => {
      if (current) persistCurrent();
    });
    window.addEventListener('pagehide', () => {
      if (current) persistCurrent();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && current) persistCurrent();
    });

    // ---------------------------------------------------------------
    // INTERFAZ: botón en el panel social de la pantalla principal (a la mitad de los iconos)
    // y popup con el mismo estilo que los popups del juego. También con Alt+H.
    // ---------------------------------------------------------------
    let root = null,
      overlay = null,
      listEl = null,
      countEl = null,
      statusEl = null,
      isOpen = false;

    function fmtDuration(sec) {
      const m = Math.floor(sec / 60),
        s = sec % 60;
      return m ? `${m}m ${s}s` : `${s}s`;
    }

    function gameBtn(label, cls, onClick) {
      const b = document.createElement('button');
      b.className = 'ss_button ' + cls + ' btn_md no_margin_bottom';
      b.textContent = label;
      b.addEventListener('click', onClick);
      return b;
    }

    const SHADOW = 'text-shadow:0 1px 2px rgba(0,0,0,.7);';

    function buildPopup() {
      overlay = document.createElement('div');
      overlay.style.cssText =
        'position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147482000;background:rgba(0,0,0,.45);display:none;';
      overlay.addEventListener('click', closePopup);

      root = document.createElement('div');
      root.className = 'popup_window popup_lg centered roundme_md';
      root.style.cssText = 'position:fixed;z-index:2147482001;display:none;max-height:92vh;';
      ['keydown', 'keyup', 'keypress'].forEach((ev) => root.addEventListener(ev, (e) => e.stopPropagation()));

      const close = document.createElement('button');
      close.className = 'popup_close clickme roundme_sm';
      close.innerHTML = '<i class="fas fa-times text_white fa-2x"></i>';
      close.addEventListener('click', closePopup);
      root.appendChild(close);

      const inner = document.createElement('div');
      inner.id = 'ss-history';
      const title = document.createElement('h1');
      title.className = 'roundme_sm text-center';
      title.textContent = L('Historial de partidas', 'Game history');
      countEl = document.createElement('div');
      countEl.className = 'text-center text_white';
      countEl.style.cssText = 'margin-top:6px;font-size:14px;font-weight:700;' + SHADOW;

      const wrap = document.createElement('div');
      wrap.className = 'roundme_sm fullwidth f_col ss_margintop_sm';
      wrap.style.cssText = 'background:rgba(0,0,0,.32);padding:10px 14px;max-height:56vh;overflow-y:auto;';
      listEl = wrap;

      statusEl = document.createElement('div');
      statusEl.className = 'text_white';
      statusEl.style.cssText = 'margin:8px 2px 12px;font-size:11px;font-weight:600;opacity:.7;' + SHADOW;

      const footer = document.createElement('div');
      footer.className =
        'display-grid grid-align-items-center justify-items-strech grid-gap-1 fullwidth gap-sm';
      footer.append(
        gameBtn(L('Borrar', 'Delete'), 'btn_red bevel_red', () => {
          if (confirm(L('¿Borrar todo el historial?', 'Delete the whole history?'))) {
            save([]);
            renderIfOpen();
          }
        }),
      );

      inner.append(title, countEl, wrap, statusEl, footer);
      root.appendChild(inner);
      document.body.appendChild(overlay);
      document.body.appendChild(root);
    }

    function render() {
      const list = load().slice().reverse();
      countEl.textContent =
        list.length + (list.length === 1 ? L(' partida', ' game') : L(' partidas', ' games'));
      listEl.textContent = '';
      if (!list.length) {
        const empty = document.createElement('div');
        empty.className = 'text_white text-center';
        empty.style.cssText = 'padding:18px 0;font-weight:700;opacity:.75;' + SHADOW;
        empty.textContent = L('Todavía no hay partidas registradas.', 'No games recorded yet.');
        listEl.appendChild(empty);
      }
      for (const g of list) {
        const row = document.createElement('div');
        row.style.cssText =
          'display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.15);';
        {
          const firstKey = g.imgs && Object.keys(g.imgs)[0];
          const own = g.mapImage || (firstKey ? g.imgs[firstKey] : null);
          if (own) {
            snapshotImage(own); // si aún no tiene copia (partidas viejas), se congela tal como se ve ahora
            const img = document.createElement('img');
            img.src = frozen(own);
            img.alt = img.title = g.map || '';
            img.style.cssText = 'width:64px;height:44px;object-fit:cover;border-radius:6px;flex:none;';
            img.addEventListener('error', () => {
              img.style.visibility = 'hidden';
            });
            row.appendChild(img);
          }
        }
        const info = document.createElement('div');
        info.style.cssText = 'flex:1;min-width:0;';
        const top = document.createElement('div');
        top.style.cssText = 'font-size:15px;font-weight:700;color:#fff;' + SHADOW;
        const live = current && current.id === g.id ? L(' • en curso', ' • live') : '';
        if (g.code) {
          top.appendChild(document.createTextNode(L('Sala ', 'Room ')));
          const codeEl = document.createElement('span');
          codeEl.textContent = g.code;
          if (!(current && current.id === g.id)) {
            // la partida en curso no se puede "volver a entrar"
            codeEl.style.cssText =
              'cursor:pointer;text-decoration:underline;text-underline-offset:3px;color:#ffd24a;';
            codeEl.title = L('Clic para entrar a esta partida', 'Click to join this game');
            codeEl.addEventListener('mouseenter', () => {
              codeEl.style.color = '#fff';
            });
            codeEl.addEventListener('mouseleave', () => {
              codeEl.style.color = '#ffd24a';
            });
            codeEl.addEventListener('click', (ev) => {
              ev.stopPropagation();
              joinCode(g.code);
            });
          }
          top.appendChild(codeEl);
          if (live) top.appendChild(document.createTextNode(live));
        } else {
          top.textContent = L('Partida sin código', 'Game without code') + live;
        }
        const meta = document.createElement('div');
        meta.style.cssText = 'font-size:13px;font-weight:600;color:rgba(255,255,255,.78);' + SHADOW;
        const maps = g.maps && g.maps.length ? g.maps.join(' → ') : g.map;
        const extra = [g.mode, maps, g.server].filter(Boolean).join(' · ');
        meta.textContent = `${new Date(g.startedAt).toLocaleString()} · ${fmtDuration(g.durationSec)}${extra ? ' · ' + extra : ''}`;
        info.append(top, meta);
        row.appendChild(info);
        listEl.appendChild(row);
      }
      statusEl.textContent = L(
        `Estado: ${lastState.inGame ? 'en partida' : 'en menú'} · código visto: ${lastState.code || 'ninguno'} · mapa: ${readGameInfo().map || 'ninguno'} · lectura silenciosa: ${readStateCode() ? 'sí' : 'no'} · imagen del mapa: ${current && current.map ? (current.mapImage ? 'ok' : 'no encontrada') : '—'}`,
        `State: ${lastState.inGame ? 'in game' : 'in menu'} · code seen: ${lastState.code || 'none'} · map: ${readGameInfo().map || 'none'} · silent read: ${readStateCode() ? 'yes' : 'no'} · map image: ${current && current.map ? (current.mapImage ? 'ok' : 'not found') : '—'}`,
      );
    }

    // Entrar a una sala del historial: se hace lo mismo que harías a mano: «Play with Friends!» → escribir el código → unirse.
    const sleepMs = (ms) => new Promise((r) => setTimeout(r, ms));
    const isVis = (e) => !!e && typeof e.getClientRects === 'function' && e.getClientRects().length > 0;
    async function waitFor(fn, ms) {
      const t0 = Date.now();
      while (Date.now() - t0 < ms) {
        const v = fn();
        if (v) return v;
        await sleepMs(120);
      }
      return null;
    }
    function setInputValue(inp, val) {
      // el juego (Vue) necesita los eventos de escritura reales
      const d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
      d.set.call(inp, val);
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      inp.dispatchEvent(new Event('change', { bubbles: true }));
    }
    const toastMsg = (m) => {
      try {
        mmToast(m);
      } catch (e) {
        console.warn('[SS History]', m);
      }
    };
    async function joinFlow(code) {
      try {
        const findInput = () =>
          Array.from(document.querySelectorAll('input.ss_field, input[type="text"]')).find(
            (i) => isVis(i) && /code|c[oó]digo/i.test(i.placeholder || ''),
          );
        let inp = findInput();
        if (!inp) {
          const playBtn = await waitFor(
            () =>
              Array.from(document.querySelectorAll('button')).find(
                (b) =>
                  isVis(b) &&
                  (b.classList.contains('btn_play_w_friends') ||
                    /play with friends|jugar con amigos/i.test(b.textContent || '')),
              ),
            20000,
          );
          if (!playBtn) {
            toastMsg(
              L(
                'No encontré el botón «Play with Friends!». Entra al menú principal.',
                'I couldn’t find “Play with Friends!”. Go to the main menu.',
              ),
            );
            return;
          }
          playBtn.click();
          inp = await waitFor(findInput, 3500);
          if (!inp) {
            // quizá primero hay que elegir «unirse con código»
            const j = Array.from(document.querySelectorAll('button, .ss_button')).find(
              (b) =>
                isVis(b) &&
                !b.classList.contains('btn_play_w_friends') &&
                /join|unirse|have a code|tengo un c/i.test(b.textContent || ''),
            );
            if (j) {
              j.click();
              inp = await waitFor(findInput, 3000);
            }
          }
        }
        if (!inp) {
          toastMsg(L('No apareció el campo del código.', 'The code field didn’t show up.'));
          return;
        }
        inp.focus();
        setInputValue(inp, code);
        await sleepMs(200);
        // botón «Join Game!» (button.ss_button_join): aparece/se activa al escribir el código
        let joinBtn = await waitFor(() => {
          const b = document.querySelector('button.ss_button_join');
          return b && isVis(b) && !b.disabled ? b : null;
        }, 2500);
        if (joinBtn) {
          joinBtn.click();
          return;
        }
        // si el juego cambia ese botón: el que esté más cerca del campo
        for (let el = inp.parentElement, n = 0; el && n < 6 && !joinBtn; el = el.parentElement, n++) {
          joinBtn = Array.from(el.querySelectorAll('button')).find(
            (b) =>
              isVis(b) &&
              !b.disabled &&
              !b.classList.contains('popup_close') &&
              !b.classList.contains('btn_play_w_friends') &&
              /join|unirse|unir|enter|entrar|go\b|ok\b|play|jugar|submit|aceptar/i.test(
                (b.textContent || '') + ' ' + (b.title || '') + ' ' + (b.getAttribute('aria-label') || ''),
              ),
          );
        }
        if (joinBtn) {
          joinBtn.click();
          return;
        }
        const ev = (type) =>
          new KeyboardEvent(type, {
            key: 'Enter',
            code: 'Enter',
            keyCode: 13,
            which: 13,
            bubbles: true,
            cancelable: true,
          });
        inp.dispatchEvent(ev('keydown'));
        inp.dispatchEvent(ev('keypress'));
        inp.dispatchEvent(ev('keyup'));
        const form = inp.closest('form');
        if (form && form.requestSubmit) {
          try {
            form.requestSubmit();
          } catch (e) {}
        }
        toastMsg(
          L(
            'Código escrito: ' + code + '. Si no entra solo, pulsa el botón para unirte.',
            'Code typed: ' + code + '. If it doesn’t join, press the join button.',
          ),
        );
      } catch (e) {
        console.warn('[SS History] no pude entrar a la sala', e);
      }
    }
    function joinCode(code) {
      try {
        closePopup();
        const inGame = !!document.querySelector(SELECTORS.inGame);
        if (!inGame) {
          joinFlow(code);
          return;
        }
        if (
          !confirm(
            L(
              'Vas a salir de la partida actual para entrar a la sala ' + code + '. ¿Continuar?',
              'You will leave the current game to join room ' + code + '. Continue?',
            ),
          )
        )
          return;
        // dentro de una partida no hay botón de «Play with Friends!»: se recarga al menú y allí se entra solo
        try {
          sessionStorage.setItem('ssHistJoin', code);
        } catch (e) {}
        try {
          history.replaceState(null, '', location.pathname + location.search);
        } catch (e) {} // sin #código para que no vuelva a la partida anterior
        location.reload();
      } catch (e) {
        console.warn('[SS History] no pude entrar a la sala', e);
      }
    }

    function renderIfOpen() {
      if (isOpen && root) render();
    }

    function openPopup() {
      if (!root) buildPopup();
      isOpen = true;
      overlay.style.display = 'block';
      root.style.display = 'block';
      render();
    }

    function closePopup() {
      isOpen = false;
      if (root) {
        root.style.display = 'none';
        overlay.style.display = 'none';
      }
    }

    function toggle() {
      isOpen ? closePopup() : openPopup();
    }

    // Botón del panel social: los iconos se parten a la mitad y el botón queda en medio.
    // Mismo alto que los iconos, más largo que ancho (estilo ss_bigtab del juego).
    function placeButton() {
      const panelEl = document.getElementById('social_panel');
      if (!panelEl) return;
      let btn = document.getElementById('ss-history-btn');
      if (btn && btn.parentElement === panelEl) return;
      if (btn) btn.remove();
      const items = Array.from(panelEl.children).filter(
        (c) => c.classList && c.classList.contains('social-media'),
      );
      if (items.length < 2) return;
      const iconWrap = items[0].querySelector('.icon-wrap');
      const H = iconWrap ? Math.round(iconWrap.getBoundingClientRect().height) : 0;
      if (!H) return; // el panel todavía no es visible

      btn = document.createElement('button');
      btn.id = 'ss-history-btn';
      btn.className =
        'ss_bigtab roundme_md font-sigmar f_row align-items-center justify-content-center gap-sm';
      btn.title = L('Historial de partidas (Alt+H)', 'Game history (Alt+H)');
      btn.setAttribute('aria-label', L('Historial de partidas', 'Game history'));
      btn.style.cssText = `height:${H}px;min-height:0;width:auto;min-width:${Math.round(H * 3.5)}px;padding:0 14px;margin:0;flex:none;white-space:nowrap;`;
      const ic = document.createElement('i');
      ic.className = 'fas fa-history text_white';
      ic.style.cssText = `font-size:${Math.round(H * 0.5)}px;filter:drop-shadow(0 2px 0 #8a4300);`;
      const tx = document.createElement('span');
      tx.className = 'text_white';
      tx.textContent = L('HISTORIAL', 'HISTORY');
      tx.style.cssText = `font-size:${Math.round(H * 0.44)}px;line-height:1;`;
      btn.append(ic, tx);
      btn.addEventListener('click', toggle);

      const mid = Math.ceil(items.length / 2);
      panelEl.insertBefore(btn, items[mid]);
    }

    function initUI() {
      try {
        const pend = sessionStorage.getItem('ssHistJoin');
        if (pend) {
          sessionStorage.removeItem('ssHistJoin');
          joinFlow(pend);
        }
      } catch (e) {}
      const st = document.createElement('style');
      st.textContent =
        'html[data-ss-autoshare] #shareLinkPopup{opacity:0!important;pointer-events:none!important;}' +
        // botón naranja (como «Comprar VIP») con letras grandes y con contorno
        '#ss-history-btn.ss_bigtab{background:linear-gradient(#ffb43c,#f28a0c)!important;border-color:#b85f00!important;box-shadow:0 .22em 0 #b85f00,0 .34em .55em rgba(0,0,0,.28)!important;cursor:pointer;}' +
        '#ss-history-btn.ss_bigtab:hover{filter:brightness(1.1);}' +
        '#ss-history-btn.ss_bigtab:active{transform:translateY(.12em);box-shadow:0 .1em 0 #b85f00!important;}' +
        '#ss-history-btn span{color:#fff!important;font-weight:900;letter-spacing:.06em;text-shadow:-1px -1px 0 #8a4300,1px -1px 0 #8a4300,-1px 1px 0 #8a4300,1px 1px 0 #8a4300,0 2px 0 #8a4300,0 3px 5px rgba(0,0,0,.45);}';
      (document.head || document.documentElement).appendChild(st);
      placeButton();
      setInterval(placeButton, 1000);
    }

    document.addEventListener(
      'keydown',
      (e) => {
        if (e.altKey && e.key.toLowerCase() === 'h') {
          e.preventDefault();
          toggle();
        } else if (e.key === 'Escape' && isOpen) {
          closePopup();
        }
      },
      true,
    );

    if (document.body) initUI();
    else document.addEventListener('DOMContentLoaded', initUI);

    try {
      tick();
    } catch (e) {
      console.warn('[SS History] tick inicial falló', e);
    }
    return { toggle, isOpen: () => isOpen };
  })();
  Object.assign(I18N.es, { modHist: 'Historial de partidas' });
  Object.assign(I18N.en, { modHist: 'Game history' });
  registerModule({
    id: 'history',
    category: { id: 'other', order: 4, label: () => t('catOther') },
    name: () => t('modHist'),
    isOpen: () => HIST.isOpen(),
    toggle: () => {
      HIST.toggle();
      renderMenu();
    },
  });
  /* ====== Captura de pantalla (fusionado del userscript «Shell Shockers - Captura de pantalla») ====== */
  // Se guarda aparte de los ajustes de Neonix (clave propia), igual que otros módulos.
  const SHOT_KEY = 'smm_shot_v1';
  const SHOT = (() => {
    const d = { key: 'F7', selfieKey: 'F8', save: true, clipboard: false, html: false };
    try {
      const r = JSON.parse(localStorage.getItem(SHOT_KEY) || '{}');
      ['key', 'selfieKey'].forEach((k) => {
        if (r && typeof r[k] === 'string' && r[k].length <= 40) d[k] = r[k];
      });
      ['save', 'clipboard', 'html'].forEach((k) => {
        if (typeof r[k] === 'boolean') d[k] = r[k];
      });
    } catch (e) {}
    return d;
  })();
  const shotStore = () => {
    try {
      localStorage.setItem(SHOT_KEY, JSON.stringify(SHOT));
    } catch (e) {}
  };
  const shs = (es, en) => (settings.lang === 'es' ? es : en);
  let shotListening = false;
  // Historial de capturas en IndexedDB (las imágenes no caben en localStorage): al pasar del límite se borra la más antigua
  const SHOT_MAX = 10;
  let shotDbP = null;
  function shotDb() {
    if (!shotDbP)
      shotDbP = new Promise((res, rej) => {
        const r = indexedDB.open('smm_shots', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('shots', { keyPath: 'id', autoIncrement: true });
        r.onsuccess = () => res(r.result);
        r.onerror = () => {
          shotDbP = null;
          rej(r.error);
        };
      });
    return shotDbP;
  }
  async function shotTx(mode, fn) {
    const db = await shotDb();
    return new Promise((res, rej) => {
      const tx = db.transaction('shots', mode),
        req = fn(tx.objectStore('shots'));
      tx.oncomplete = () => res(req && req.result);
      tx.onerror = tx.onabort = () => rej(tx.error);
    });
  }
  async function shotHistAdd(blob) {
    try {
      await shotTx('readwrite', (st) => {
        st.add({ time: Date.now(), blob });
        const k = st.getAllKeys();
        k.onsuccess = () =>
          k.result.slice(0, Math.max(0, k.result.length - SHOT_MAX)).forEach((id) => st.delete(id));
      });
      await shotLoad();
    } catch (e) {
      log('historial capturas', e);
      mmToast(shs('No se pudo guardar en el historial', 'Could not save to the history'));
    }
  }
  const shotEngine = (function () {
    // El juego dibuja en WebGL: se conserva el buffer y se lee el canvas justo después de que el juego pinte un frame.
    const GC = W.HTMLCanvasElement.prototype.getContext;
    W.HTMLCanvasElement.prototype.getContext = function (type, attrs) {
      if (typeof type === 'string' && /webgl/i.test(type))
        attrs = Object.assign({}, attrs, { preserveDrawingBuffer: true });
      return GC.call(this, type, attrs);
    };
    let pending = null;
    const RAF = W.requestAnimationFrame.bind(W);
    W.requestAnimationFrame = function (cb) {
      return RAF((ts) => {
        try {
          return cb(ts);
        } finally {
          if (pending) tryCapture();
        }
      });
    };
    const probe = document.createElement('canvas');
    probe.width = probe.height = 16;
    const pctx = probe.getContext('2d', { willReadFrequently: true });
    const findCanvas = () =>
      [...document.querySelectorAll('canvas')]
        .filter((c) => c.width > 0 && c.height > 0 && c.clientWidth > 0)
        .sort((a, b) => b.width * b.height - a.width * a.height)[0] || null;
    function dataURLToBlob(url) {
      const [head, b64] = url.split(',');
      const bin = atob(b64),
        arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return new Blob([arr], { type: head.match(/:(.*?);/)[1] });
    }
    function done(p, blob, why) {
      if (pending === p) pending = null;
      blob ? p.res(blob) : p.rej(new Error(why || shs('sin resultado', 'no result')));
    }
    function tryCapture() {
      const p = pending;
      if (!p) return;
      p.frames++;
      const c = findCanvas();
      if (!c) {
        if (p.frames > 5) done(p, null, shs('no hay canvas', 'no canvas found'));
        return;
      }
      try {
        pctx.clearRect(0, 0, 16, 16);
        pctx.drawImage(c, 0, 0, 16, 16);
        const d = pctx.getImageData(0, 0, 16, 16).data;
        let any = false;
        for (let i = 0; i < d.length; i += 4) {
          if (d[i] | d[i + 1] | d[i + 2] | d[i + 3]) {
            any = true;
            break;
          }
        }
        if (any) done(p, dataURLToBlob(c.toDataURL('image/png')));
        else if (p.frames >= 20) done(p, null, shs('el canvas sale vacío', 'the canvas is empty'));
      } catch (e) {
        done(p, null, (e && e.message) || String(e));
      }
    }
    // Con HTML: el propio navegador redibuja la página dentro de un SVG (sin compartir pantalla).
    // Capas: fondo CSS de la página, imagen del juego y encima el HTML.
    const SKIP = '#smm,.smm-win,.cwt-win,#cwt-corner,#smm-theme-win,#smm-toast';
    async function drawBackground(lib, ctx, w, h, scale) {
      for (const node of [document.documentElement, document.body]) {
        const cs = getComputedStyle(node);
        if (cs.backgroundImage === 'none' && cs.backgroundColor === 'rgba(0, 0, 0, 0)') continue;
        const div = document.createElement('div');
        div.style.cssText = 'position:fixed;left:0;top:0;z-index:-2147483647;pointer-events:none;';
        div.style.width = w + 'px';
        div.style.height = h + 'px';
        ['backgroundColor', 'backgroundImage', 'backgroundSize', 'backgroundPosition', 'backgroundRepeat'].forEach(
          (k) => (div.style[k] = cs[k]),
        );
        document.documentElement.appendChild(div);
        try {
          const layer = await lib.domToCanvas(div, { width: w, height: h, scale });
          ctx.drawImage(layer, 0, 0, ctx.canvas.width, ctx.canvas.height);
        } finally {
          div.remove();
        }
      }
    }
    async function addHtml(gameBlob) {
      const lib = typeof modernScreenshot !== 'undefined' ? modernScreenshot : null;
      if (!lib)
        throw new Error(shs('no se cargó la librería de capturas; reinstala el script', 'the capture library did not load; reinstall the script'));
      const game = await createImageBitmap(gameBlob);
      const w = window.innerWidth,
        h = window.innerHeight,
        scale = game.width / w;
      const cv = document.createElement('canvas');
      cv.width = game.width;
      cv.height = game.height;
      const ctx = cv.getContext('2d');
      await drawBackground(lib, ctx, w, h, scale);
      ctx.drawImage(game, 0, 0);
      const ui = await lib.domToCanvas(document.body, {
        width: w,
        height: h,
        scale,
        style: { background: 'transparent', margin: '0' },
        // Los elementos ocultos (popups cerrados, listas) no se copian: es lo que más tiempo quitaba
        filter: (n) =>
          !(
            n.nodeType === 1 &&
            (n.tagName === 'CANVAS' ||
              n.tagName === 'IFRAME' ||
              n.matches(SKIP) ||
              (n instanceof HTMLElement && getComputedStyle(n).display === 'none'))
          ),
      });
      ctx.drawImage(ui, 0, 0, cv.width, cv.height);
      return new Promise((res, rej) =>
        cv.toBlob((b) => (b ? res(b) : rej(new Error(shs('sin resultado', 'no result')))), 'image/png'),
      );
    }
    function capture() {
      return new Promise((res, rej) => {
        const p = { res, rej, frames: 0 };
        pending = p;
        tryCapture();
        setTimeout(() => {
          if (pending === p) done(p, null, shs('tiempo agotado', 'timed out'));
        }, 1500);
      });
    }
    const pad = (n) => String(n).padStart(2, '0');
    const fileName = () => {
      const d = new Date();
      return (
        'shellshock_' +
        d.getFullYear() +
        '-' +
        pad(d.getMonth() + 1) +
        '-' +
        pad(d.getDate()) +
        '_' +
        pad(d.getHours()) +
        '-' +
        pad(d.getMinutes()) +
        '-' +
        pad(d.getSeconds()) +
        '.png'
      );
    };
    function download(blob) {
      const url = URL.createObjectURL(blob),
        a = document.createElement('a');
      a.href = url;
      a.download = fileName();
      document.documentElement.appendChild(a);
      a.click();
      if (a.remove) a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    }
    async function deliver(blob) {
        await shotHistAdd(blob);
        if (SHOT.save) download(blob);
        let copied = false;
        if (SHOT.clipboard) {
          try {
            await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
            copied = true;
          } catch (e) {
            mmToast(shs('No se pudo copiar al portapapeles', 'Could not copy to the clipboard'));
          }
        }
        if (!SHOT.save && !copied)
          mmToast(shs('📸 Captura añadida al historial', '📸 Screenshot added to history'));
        else
          mmToast(
            shs(
              '📸 Captura ' +
                (SHOT.save && copied ? 'guardada y copiada' : SHOT.save ? 'guardada' : 'copiada'),
              '📸 Screenshot ' + (SHOT.save && copied ? 'saved and copied' : SHOT.save ? 'saved' : 'copied'),
            ),
          );
    }
    // Selfie: la cámara se gira hacia tu huevo, se captura el juego (sin HTML) y se restaura
    const selfieCam = (on) =>
      SELFIE.post.call(SELFIE.worker, {
        __ss: 1,
        d: on
          ? {
              mode: 'front', // te mira de frente
              d: 2.5, // distancia de la cámara
              up: 0.2, // altura extra de la cámara
              eggH: 0.65, // tamaño del huevo
              yaw: 0, // giro extra de la skin, en grados
              lift: 0, // subir (+) o bajar (-) el huevo
              tilt: 25, // inclinación máxima al mirar arriba o abajo, en grados
              color: '#f4ead5', // color del huevo liso (solo si no carga tu skin)
              ms: 5000,
              hideWeapon: true,
              egg: true,
            }
          : { mode: 'off' },
      });
    let busy = false;
    async function selfie() {
      if (busy) return;
      if (!SELFIE.worker) {
        mmToast(shs('El juego aún no está listo: recarga con F5', 'The game is not ready yet: reload with F5'));
        return;
      }
      busy = true;
      try {
        selfieCam(true);
        await new Promise((r) => setTimeout(r, 450)); // deja dibujar unos frames con la cámara nueva
        const blob = await capture();
        selfieCam(false);
        await deliver(blob);
      } catch (e) {
        mmToast(shs('No se pudo hacer el selfie: ', 'Could not take the selfie: ') + ((e && e.message) || e));
      } finally {
        selfieCam(false);
        busy = false;
      }
    }
    async function shot() {
      if (busy) return;
      busy = true;
      try {
        let blob = await capture();
        if (SHOT.html) mmToast(shs('📸 Capturando…', '📸 Capturing…'));
        if (SHOT.html) blob = await addHtml(blob);
        await deliver(blob);
      } catch (e) {
        mmToast(
          shs('No se pudo capturar: ', 'Could not capture: ') +
            ((e && e.message) || e) +
            shs(' (¿estás dentro de una partida?)', ' (are you inside a match?)'),
        );
      } finally {
        busy = false;
      }
    }
    return { shot, selfie, download };
  })();
  const SHOT_MODS = [
    'ControlLeft',
    'ControlRight',
    'ShiftLeft',
    'ShiftRight',
    'AltLeft',
    'AltRight',
    'MetaLeft',
    'MetaRight',
  ];
  function shotCombo(e) {
    if (SHOT_MODS.includes(e.code)) return null;
    const p = [];
    if (e.ctrlKey) p.push('Ctrl');
    if (e.altKey) p.push('Alt');
    if (e.shiftKey) p.push('Shift');
    if (e.metaKey) p.push('Meta');
    p.push(e.code);
    return p.join('+');
  }
  const shotPretty = (c) =>
    c
      ? c
          .split('+')
          .map((s) => s.replace(/^Key/, '').replace(/^Digit/, ''))
          .join(' + ')
      : shs('— sin asignar —', '— unassigned —');
  window.addEventListener(
    'keydown',
    (e) => {
      if (shotListening && !shotWin.isOpen()) shotListening = false;
      if (shotListening) {
        e.preventDefault();
        e.stopPropagation();
        if (e.code === 'Escape') {
          shotListening = false;
          shotWin.render();
          return;
        }
        let c;
        if (e.code === 'Backspace' || e.code === 'Delete') c = '';
        else {
          c = shotCombo(e);
          if (c === null) return;
        }
        const other = shotListening === 'key' ? 'selfieKey' : 'key';
        if (c && SHOT[other] === c) SHOT[other] = ''; // una tecla no puede hacer las dos cosas
        SHOT[shotListening] = c;
        shotStore();
        shotListening = false;
        shotWin.render();
        return;
      }
      if (e.repeat) return;
      const c = shotCombo(e);
      if (!c || (c !== SHOT.key && c !== SHOT.selfieKey)) return;
      const tg = e.target;
      const typing = tg && (tg.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName));
      if (typing && !/^F\d+$/.test(c.split('+').pop())) return; // no molestar al escribir en el chat
      e.preventDefault();
      e.stopPropagation();
      if (c === SHOT.key) shotEngine.shot();
      else shotEngine.selfie();
    },
    true,
  );
  Object.assign(I18N.es, { modShot: 'Captura de pantalla' });
  Object.assign(I18N.en, { modShot: 'Screenshot' });
  // Popup con el estilo de las ventanas del juego: ajustes, historial y vista grande
  const shp = { root: null, overlay: null, open: false, list: [], view: null, urls: [] };
  async function shotLoad() {
    try {
      shp.list = ((await shotTx('readonly', (st) => st.getAll())) || []).reverse();
    } catch (e) {
      log('historial capturas', e);
    }
    shotWin.render();
  }
  async function shotDelete(id) {
    try {
      await shotTx('readwrite', (st) => st.delete(id));
      if (shp.view === id) shp.view = null;
      await shotLoad();
    } catch (e) {
      log('historial capturas', e);
      mmToast(shs('No se pudo borrar', 'Could not delete'));
    }
  }
  async function shotCopy(blob) {
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      mmToast(shs('Imagen copiada', 'Image copied'));
    } catch (e) {
      mmToast(shs('No se pudo copiar al portapapeles', 'Could not copy to the clipboard'));
    }
  }
  function shotEnsure() {
    if (shp.root) return;
    const ov = el('div');
    ov.style.cssText =
      'position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147482000;background:rgba(0,0,0,.45);display:none;';
    ov.onclick = () => shotWin.toggle();
    const root = el('div', 'popup_window popup_lg centered roundme_md');
    root.style.cssText = 'position:fixed;z-index:2147482001;display:none;max-height:92vh;';
    ['keydown', 'keyup', 'keypress'].forEach((ev) => root.addEventListener(ev, (e) => e.stopPropagation()));
    document.body.appendChild(ov);
    document.body.appendChild(root);
    shp.root = root;
    shp.overlay = ov;
    window.addEventListener(
      'keydown',
      (e) => {
        if (e.key !== 'Escape' || !shp.open || e.defaultPrevented) return;
        if (shp.view !== null) {
          shp.view = null;
          shotWin.render();
        } else shotWin.toggle();
      },
      true,
    );
  }
  const shotWin = {
    isOpen: () => shp.open,
    toggle() {
      shotEnsure();
      shp.open = !shp.open;
      shp.view = null;
      shotListening = false;
      shp.root.style.display = shp.overlay.style.display = shp.open ? 'block' : 'none';
      if (shp.open) {
        shotWin.render();
        shotLoad();
      }
    },
    render() {
      if (!shp.open || !shp.root) return;
      const root = shp.root;
      root.textContent = '';
      shp.urls.forEach((u) => URL.revokeObjectURL(u));
      shp.urls = [];
      const urlOf = (b) => {
        const u = URL.createObjectURL(b);
        shp.urls.push(u);
        return u;
      };
      const btn = (parent, color, text, fn) => {
        const b = el('button', 'ss_button btn_' + color + ' bevel_' + color + ' btn_sm', text);
        b.onclick = fn;
        parent.appendChild(b);
        return b;
      };
      const row = (parent) => {
        const r = el('div');
        r.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:8px;';
        parent.appendChild(r);
        return r;
      };
      const txt =
        'color:#fff;font-weight:700;font-size:13px;text-align:center;text-shadow:0 1px 2px rgba(0,0,0,.65);';
      const close = el('button', 'popup_close clickme roundme_sm');
      close.innerHTML = '<i class="fas fa-times text_white fa-2x"></i>';
      close.onclick = () => shotWin.toggle();
      root.appendChild(close);
      const wrap = el('div', 'friends-popup');
      root.appendChild(wrap);
      wrap.appendChild(el('h1', 'roundme_sm friends-title', '📸 ' + t('modShot').toUpperCase()));
      const panel = el(
        'div',
        'ss_paddingright_lg ss_paddingtop_lg ss_paddingbottom_lg ss_paddingleft_lg roundme_sm',
      );
      panel.style.cssText = 'background:rgba(0,0,0,.32);margin-top:10px;max-height:62vh;overflow-y:auto;';
      wrap.appendChild(panel);
      const actions = (parent, item) => {
        const r = row(parent);
        btn(r, 'green', shs('Copiar', 'Copy'), () => shotCopy(item.blob));
        btn(r, 'blue', shs('Descargar', 'Download'), () => shotEngine.download(item.blob));
        btn(r, 'red', shs('Borrar', 'Delete'), () => shotDelete(item.id));
        return r;
      };
      const cur = shp.list.find((x) => x.id === shp.view);
      if (cur) {
        const big = el('img', 'roundme_sm');
        big.src = urlOf(cur.blob);
        big.style.cssText = 'display:block;max-width:100%;max-height:45vh;margin:0 auto;';
        panel.appendChild(big);
        btn(actions(panel, cur), 'yolk', shs('Volver', 'Back'), () => {
          shp.view = null;
          shotWin.render();
        });
        return;
      }
      const set = row(panel);
      set.style.marginTop = '0';
      const keyBtn = (parent, prop, label) =>
        btn(
          parent,
          'blue',
          shotListening === prop ? shs('Pulsa una tecla…', 'Press a key…') : label + shotPretty(SHOT[prop]),
          () => {
            shotListening = shotListening === prop ? false : prop;
            shotWin.render();
          },
        );
      keyBtn(set, 'key', shs('Tecla: ', 'Key: '));
      [
        ['save', shs('Guardar en Descargas', 'Save to Downloads')],
        ['clipboard', shs('Copiar al capturar', 'Copy on capture')],
        ['html', shs('Mostrar HTML (chat, racha, menús)', 'Show HTML (chat, streak, menus)')],
      ].forEach(([k, label]) => {
        btn(set, SHOT[k] ? 'green' : 'red', label + ': ' + (SHOT[k] ? 'ON' : 'OFF'), () => {
          SHOT[k] = !SHOT[k];
          shotStore();
          shotWin.render();
        });
      });
      const selfieRow = row(panel);
      btn(selfieRow, 'yolk', '🤳 ' + shs('Tomar selfie', 'Take selfie'), () => shotEngine.selfie());
      keyBtn(selfieRow, 'selfieKey', shs('Tecla selfie: ', 'Selfie key: '));
      const count = el('div', '', shs('Historial ', 'History ') + shp.list.length + ' / ' + SHOT_MAX);
      count.style.cssText = txt + 'margin:12px 0 8px;';
      panel.appendChild(count);
      if (!shp.list.length) {
        const none = el('div', '', shs('Todavía no hay capturas.', 'No screenshots yet.'));
        none.style.cssText = txt;
        panel.appendChild(none);
        return;
      }
      const grid = el('div');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px;';
      panel.appendChild(grid);
      shp.list.forEach((item) => {
        const card = el('div', 'roundme_sm');
        card.style.cssText = 'background:rgba(0,0,0,.28);padding:8px;';
        const img = el('img', 'roundme_sm');
        img.src = urlOf(item.blob);
        img.style.cssText =
          'display:block;width:100%;aspect-ratio:16/9;object-fit:contain;background:#000;cursor:pointer;';
        img.title = shs('Ver en grande', 'View larger');
        img.onclick = () => {
          shp.view = item.id;
          shotWin.render();
        };
        card.appendChild(img);
        const when = el('div', '', new Date(item.time).toLocaleString());
        when.style.cssText = txt + 'margin-top:6px;';
        card.appendChild(when);
        actions(card, item);
        grid.appendChild(card);
      });
    },
  };
  // Botón de cámara en los botones de esquina del juego (se vuelve a poner si el juego redibuja el panel)
  function shotCornerButtons() {
    document.querySelectorAll('[id="corner-buttons"]').forEach((box) => {
      if (box.querySelector('.smm-shot-btn')) return;
      const b = el(
        'button',
        'ss_button btn_blue bevel_blue box_relative pause-screen-ui btn-account-w-icon text-shadow-none text_blue1 smm-shot-btn',
      );
      b.type = 'button';
      b.title = t('modShot');
      b.innerHTML = '<i class="fas fa-camera"></i>';
      b.onclick = (e) => {
        e.stopPropagation();
        b.blur();
        shotWin.toggle();
      };
      box.insertBefore(b, box.querySelector(':scope > button[title="Settings"]'));
    });
  }
  setInterval(shotCornerButtons, 1000);
  registerModule({
    id: 'shot',
    category: { id: 'other', order: 4, label: () => t('catOther') },
    name: () => t('modShot'),
    isOpen: () => shotWin.isOpen(),
    toggle: () => shotWin.toggle(),
  });
  function renderModules() {
    shotWin.render();
    softWin.render();
    emojiWin.render();
    countWin.render();
    soundWin.render();
    recolorWin.render();
    namesWin.render();
    missWin.render();
    emoteWin.render();
    themeWin.render();
    genWin.render();
    applyTheme();
  }
  const init = setInterval(() => {
    if (!document.body) return;
    clearInterval(init);
    buildWindow();
    buildMenu();
    applySoft();
    softWin.sync();
    emojiWin.sync();
    countWin.sync();
    soundWin.sync();
    recolorWin.sync();
    namesWin.sync();
    missWin.sync();
    emoteWin.sync();
    themeWin.sync();
    genWin.sync();
    thLoadImages();
    startEmoji();
    startSound();
    renderMenu();
  }, 100);
})();
